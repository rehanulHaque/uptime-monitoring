import axios from "axios";
import prisma from "./prisma.js";
import { sendMail } from "./mail.js";

export async function checkWebsite(data: {name: string, url: string, id: string, userId: string}) {
    const start = Date.now()
  let status = 'DOWN'
  let responseTime = null

  try {
    const res = await axios.get(data.url, { timeout: 5000 })
    responseTime = Date.now() - start
    status = res.status === 200 ? 'UP' : 'DOWN'
  } catch (err) {
    status = 'DOWN'
  }

  // ⛔ 1. BEFORE saving log, check if status changed
  const previousStatus = await prisma.website.findUnique({
    where: { id: data.id },
    select: { status: true },
  });
  const user = await prisma.user.findUnique({
    where: { id: data.userId },
    select: { email: true },
  })

  const hasStatusChanged = previousStatus?.status !== status;

  // Save log
  await prisma.statusLog.create({
    data: {
      websiteId: data.id,
      status,
      responseTime,
    },
  })

  // Update website's latest status
  await prisma.website.update({
    where: { id: data.id },
    data: {
      status,
      responseTime,
      lastChecked: new Date(),
    },
  })

  if (status === "DOWN" && hasStatusChanged) {
    await sendMail({to: user.email, url: data.url});
    await prisma.alert.create({
      data: {
        websiteId: data.id,
        message: "Website is down",
        userId: data.userId,
        sendAt: Date.now(),
        type: "EMAIl"
      }
    })
  }

  console.log(`✅ Checked ${data.url}: ${status} (${responseTime || 'timeout'}ms)`)
}