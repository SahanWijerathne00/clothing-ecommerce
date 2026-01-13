import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get("/orders/myorders").then((res) => setOrders(res.data));
  }, []);

  return (
    <div>
      {orders.map((o) => (
        <div key={o._id}>
          Order: {o._id} | Total: Rs. {o.totalPrice}
        </div>
      ))}
    </div>
  );
}
