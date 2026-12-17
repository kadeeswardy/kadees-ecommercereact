import { brand } from "../data/brand";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { Empty } from "../components/ui";
import { placeOrder } from "../lib/placeOrder";
import { customerSchema } from "../lib/schema";
import { useStore } from "../store";
import type { Customer } from "../types";
import { Summary } from "./Cart";

const fields = [
  ["name", "Full name", "name"],
  ["phone", "Phone", "tel"],
  ["city", "City", "address-level2"],
  ["address", "Address", "street-address"],
] as const;

export function Checkout() {
  const { lines, currency, completeOrder } = useStore();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm<Customer>({ resolver: zodResolver(customerSchema) });
  const order = useMutation({
    mutationFn: (customer: Customer) => placeOrder({ customer, lines, currency }),
    onSuccess: (placed) => {
      completeOrder(placed);
      void navigate("/orders", { replace: true });
    },
  });

  if (!lines.length && !order.isSuccess) return <Empty stamp="Bag / 0 items" title="Add something before checkout." />;

  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      <title>{`Checkout | ${brand.name}`}</title>
      <h1 className="mb-6 text-4xl">Checkout</h1>
      <Summary lines={lines} currency={currency} />
      <form noValidate onSubmit={handleSubmit((c) => order.mutate(c))} className="mt-6 flex flex-col gap-4">
        {fields.map(([key, label, autoComplete]) => (
          <label key={key} className="font-bold">
            {label}
            <input className="field font-normal" autoComplete={autoComplete} aria-invalid={!!errors[key]} {...register(key)} />
            {errors[key] && <span role="alert" className="text-sm font-normal text-sale">{errors[key].message}</span>}
          </label>
        ))}
        <p>Payment: cash on delivery.</p>
        {order.error && <p role="alert" className="text-sale">{order.error.message}</p>}
        <button className="btn" disabled={order.isPending}>{order.isPending ? "Placing order…" : "Place order"}</button>
      </form>
    </div>
  );
}
