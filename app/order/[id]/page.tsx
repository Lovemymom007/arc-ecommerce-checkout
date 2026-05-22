import NavBar from "@/components/NavBar";
import OrderStatus from "@/components/OrderStatus";

export default function OrderPage({ params }: { params: { id: string } }) {
  return (
    <>
      <NavBar />
      <main style={{ maxWidth: 640, margin: "60px auto", padding: "0 24px 80px" }}>
        <OrderStatus orderId={params.id} />
      </main>
    </>
  );
}
