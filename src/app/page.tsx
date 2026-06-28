export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <section className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-pink-100 to-white px-6 text-center">
        <h1 className="text-5xl font-bold text-pink-600">
          HOME TO MY HEART
        </h1>

        <p className="mt-4 text-xl text-gray-700">
          Luxury Private Pool Villa Pattaya
        </p>

        <p className="mt-2 max-w-xl text-gray-500">
          บ้านพักพูลวิลล่าส่วนตัว ใกล้ทะเล เหมาะสำหรับครอบครัว กลุ่มเพื่อน
          และปาร์ตี้ พร้อมสระว่ายน้ำส่วนตัว
        </p>

        <button className="mt-8 rounded-full bg-pink-500 px-8 py-4 text-lg font-semibold text-white hover:bg-pink-600">
          จองบ้านพัก
        </button>
      </section>
    </main>
  );
}
