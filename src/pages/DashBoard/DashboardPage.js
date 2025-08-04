import { useState, useEffect } from "react";


import { DashboardCard } from "./components/DashboardCard";
import { DashboardEmpty } from "./components/DashboardEmpty";

export const DashboardPage = () => {
    const token=JSON.parse(window.sessionStorage.getItem('token'));
    const id=JSON.parse(window.sessionStorage.getItem('cbid'));
  const [orders, setOrders] = useState([]);
  useEffect(()=>{
    document.title="Dashboard";
  },[]);
  useEffect(()=>{
    async function fetchOrders(){
        const response=await fetch(`${process.env.REACT_APP_HOST}/660/orders?user.id=${id}`,{
            method:'GET',
            headers:{
                'Authorization':`Bearer ${token}`,
                'Content-Type':'application/json'
            }
        });
        const data=await response.json();
        setOrders(data);
    }
    if (token && id) {
        fetchOrders();
    }
  },[token, id]);

 
  return (
    <main>
      <section>
        <p className="text-2xl text-center font-semibold dark:text-slate-100 my-10 underline underline-offset-8">My Dashboard</p>
      </section>

      <section>
        { orders.length && orders.map((order) => (
          <DashboardCard key={order.id} order={order} />
        )) }
      </section>

      <section>
        { !orders.length && <DashboardEmpty /> }
      </section>

    </main>
  )
}
