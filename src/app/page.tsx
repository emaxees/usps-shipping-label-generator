/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { User, Github, Linkedin, Earth } from "lucide-react";
import { Address } from "../types/address";
import { Parcel } from "../types/parcel";
import { LabelResult } from "../types/label";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { Modal } from "../components/Modal";
import { Spinner } from "../components/Spinner";

type FormValues = {
  from: Address;
  to: Address;
  parcel: Parcel;
};

const defaultValues: FormValues = {
  from: {
    name: "",
    street1: "",
    city: "",
    state: "",
    zip: "",
    country: "US",
  },
  to: {
    name: "",
    street1: "",
    city: "",
    state: "",
    zip: "",
    country: "US",
  },
  parcel: {
    weight: 16,
    length: 8,
    width: 6,
    height: 2,
  },
};

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LabelResult | null>(null);
  const [showLabelModal, setShowLabelModal] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues,
    mode: "onTouched",
  });

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    setError(null);
    setResult(null);
    setImgLoaded(false);
    try {
      const res = await fetch("/api/label", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fromAddress: data.from,
          toAddress: data.to,
          parcel: data.parcel,
        }),
      });
      const resData = await res.json();
      if (!res.ok) throw new Error(resData.error || "Unknown error");
      setResult(resData);
      setShowLabelModal(true);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || "Failed to generate label.");
      } else {
        setError("Failed to generate label.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setShowLabelModal(false);
    setImgLoaded(false);
  };

  const renderLeftPanel = () => (
    <aside className="w-full md:w-1/2 flex flex-col justify-center items-center bg-black p-8 md:p-12 text-white gap-8">
      <div className="max-w-xs w-full">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
          <span>UPSP SHIPPING</span>
          <br />
          <span>Label <span className="text-yellow-300">Generator</span></span>
        </h1>
        <div className="mt-8 flex flex-col gap-4 text-base">
          <div className="flex items-center gap-3">
            <Github className="w-5 h-5 " />
            <span>
              <a href="https://github.com/emaxees/usps-shipping-label-generator" className="underline transition-colors" target="_blank" rel="noopener noreferrer">
                Get repo
              </a>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 " />
            <span>Made by Max for https://turno.com/</span>
          </div>
        </div>
      </div>
      <div className="flex gap-4 mt-8">
        <a href="https://maximilianoescobar.dev/" target="_blank" rel="noopener noreferrer" className=" hover:text-white transition-colors">
          <Earth className="w-6 h-6" />
        </a>
        <a href="https://www.linkedin.com/in/maximilianoescobar/" target="_blank" rel="noopener noreferrer" className=" hover:text-white transition-colors">
          <Linkedin className="w-6 h-6" />
        </a>
      </div>
    </aside>
  );

  const renderRightPanel = () => (
    <main className="w-full md:w-1/2 flex flex-col justify-center items-center bg-accent p-4 md:p-12 min-h-screen">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6 md:p-10 flex flex-col gap-6">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <fieldset className="border border-magenta rounded-lg p-4 flex flex-col gap-2">
            <legend className="text-sm font-semibold text-magenta px-2">From Address</legend>
            <Input {...register("from.name", { required: "Name is required" })} placeholder="Name" autoComplete="off" />
            {errors.from?.name && <span className="text-red-500 text-xs">{errors.from.name.message}</span>}
            <Input {...register("from.street1", { required: "Street is required" })} placeholder="Street" autoComplete="off" />
            {errors.from?.street1 && <span className="text-red-500 text-xs">{errors.from.street1.message}</span>}
            <div className="flex gap-2">
              <Input {...register("from.city", { required: "City is required" })} placeholder="City" className="flex-1" autoComplete="off" />
              <Input {...register("from.state", { required: "State is required" })} placeholder="State" className="w-16" autoComplete="off" />
              <Input {...register("from.zip", { required: "ZIP is required" })} placeholder="ZIP" className="w-20" autoComplete="off" />
            </div>
          </fieldset>
          <fieldset className="border border-magenta rounded-lg p-4 flex flex-col gap-2">
            <legend className="text-sm font-semibold text-magenta px-2">To Address</legend>
            <Input {...register("to.name", { required: "Name is required" })} placeholder="Name" autoComplete="off" />
            {errors.to?.name && <span className="text-red-500 text-xs">{errors.to.name.message}</span>}
            <Input {...register("to.street1", { required: "Street is required" })} placeholder="Street" autoComplete="off" />
            {errors.to?.street1 && <span className="text-red-500 text-xs">{errors.to.street1.message}</span>}
            <div className="flex gap-2">
              <Input {...register("to.city", { required: "City is required" })} placeholder="City" className="flex-1" autoComplete="off" />
              <Input {...register("to.state", { required: "State is required" })} placeholder="State" className="w-16" autoComplete="off" />
              <Input {...register("to.zip", { required: "ZIP is required" })} placeholder="ZIP" className="w-20" autoComplete="off" />
            </div>
          </fieldset>
          <fieldset className="border border-magenta rounded-lg p-4 flex flex-col gap-2">
            <legend className="text-sm font-semibold text-magenta px-2">Package</legend>
            <div className="flex gap-2">
              <Input
                {...register("parcel.weight", {
                  required: "Weight is required",
                  min: { value: 1, message: "Min 1oz" },
                })}
                type="number"
                placeholder="Weight (oz)"
                className="flex-1"
              />
              <Input
                {...register("parcel.length", {
                  required: "Length is required",
                  min: { value: 1, message: "Min 1in" },
                })}
                type="number"
                placeholder="Length (in)"
                className="flex-1"
              />
            </div>
            <div className="flex gap-2">
              <Input
                {...register("parcel.width", {
                  required: "Width is required",
                  min: { value: 1, message: "Min 1in" },
                })}
                type="number"
                placeholder="Width (in)"
                className="flex-1"
              />
              <Input
                {...register("parcel.height", {
                  required: "Height is required",
                  min: { value: 1, message: "Min 1in" },
                })}
                type="number"
                placeholder="Height (in)"
                className="flex-1"
              />
            </div>
          </fieldset>
          <Button
            type="submit"
            disabled={loading}
            className="mt-2 bg-amber-400 hover:bg-amber-500 text-white font-bold py-2.5 rounded-xl shadow transition disabled:opacity-60 w-full cursor-pointer"
          >
            {loading ? "Generating Label..." : "Generate Label"}
          </Button>
        </form>
        {error && <div className="text-magenta text-center">{error}</div>}
        {result && (
          <div className="flex flex-col items-center gap-2">
            <Button className="bg-white border-1 border-amber-500 hover:bg-amber-500 hover:text-white text-amber-500 font-bold py-2.5 rounded-xl shadow transition disabled:opacity-60 w-full cursor-pointer" onClick={() => setShowLabelModal(true)}>
              View Label
            </Button>
          </div>
        )}
      </div>
    </main>
  );

  return (
    <>
      <Modal open={loading}>
        <div className="flex flex-col items-center gap-4">
          <Spinner />
          <span className="text-magenta text-lg font-bold">Generating label...</span>
        </div>
      </Modal>
      <Modal open={!!result && showLabelModal} onClose={handleCloseModal}>
        {result && (
          <div className="flex flex-col items-center gap-2">
            <div>
              <span className="font-semibold">Tracking Code:</span> {result.trackingCode}
            </div>
            <div>
              <span className="font-semibold">Service:</span> {result.rate.service} ({result.rate.carrier}) - ${result.rate.rate}
            </div>
            <div className="my-2 w-full flex justify-center min-h-[180px]">
              {!imgLoaded && (
                <div className="w-[358px] h-[536px] rounded bg-amber-200 animate-pulse" />
              )}
              <img
                src={result.labelUrl}
                alt="Shipping Label"
                className={`max-w-xs border rounded shadow transition-opacity duration-300 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
                onLoad={() => setImgLoaded(true)}
                style={{ display: imgLoaded ? "block" : "none" }}
              />
            </div>
            <a
              href={result.labelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-magenta underline font-medium"
            >
              Download/Print Label
            </a>
          </div>
        )}
      </Modal>
      <div className="min-h-screen w-full flex flex-col md:flex-row bg-secondary">
        {renderLeftPanel()}
        {renderRightPanel()}
      </div>
    </>
  );
}
