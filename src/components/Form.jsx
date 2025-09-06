import { CalendarDays, ChevronDown } from "lucide-react";
import React, { useState } from "react";

const Form = () => {
  const [tipoViagem, setTipoViagem] = useState("idaVolta");
  return (
    <form
      action=""
      className="max-w-[1000px] w-full absolute z-10 -bottom-[120px] left-1/2 -translate-x-1/2 bg-white p-4 md:p-6 flex flex-col gap-4 text-sm shadow-md rounded-2xl"
    >
      <div className="flex items-center font-medium gap-4">
        <label htmlFor="idaVolta" className="flex items-center gap-1">
          <span>Ida e Volta</span>
          <input
            type="radio"
            id="idaVolta"
            name="tipoViagem"
            value="idaVolta"
            className=" checked:bg-primary focus:outline-none focus:ring-primary"
            checked={tipoViagem === "idaVolta"}
            onChange={() => setTipoViagem("idaVolta")}
          />
        </label>

        <label htmlFor="ida" className="flex items-center gap-1">
          <span>Ida</span>
          <input
            type="radio"
            id="ida"
            name="tipoViagem"
            value="ida"
            className="focus:outline-none focus:ring-primary"
            checked={tipoViagem === "ida"}
            onChange={() => setTipoViagem("ida")}
          />
        </label>
      </div>
      <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="flex flex-col gap-1 flex-1">
          <label htmlFor="origem" className="font-medium">
            Origem:
          </label>
          <input
            type="text"
            id="origem"
            placeholder="Escolher Origem"
            className="px-3 py-2 placeholder-slate-500 border border-slate-300 bg-slate-50 rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="flex flex-col gap-1 flex-1">
          <label htmlFor="destino" className="font-medium">
            Destino:
          </label>
          <input
            type="text"
            id="destino"
            placeholder="Escolher Destino"
            className="px-3 py-2 placeholder-slate-500 border border-slate-300 bg-slate-50 rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="flex flex-col gap-1 flex-1 relative">
          <label htmlFor="ida" className="font-medium">
            Data de ida:
          </label>
          <input
            type="date"
            id="ida"
            className="px-3 py-2 text-slate-500 border border-slate-300 bg-slate-50 rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-primary [&::-webkit-calendar-picker-indicator]:hidden"
          />
          <CalendarDays
            size={16}
            className="text-primary absolute right-2 bottom-2.5 pointer-events-none"
          />
        </div>
        {tipoViagem === "idaVolta" && (
          <div className="flex flex-col gap-1 flex-1 relative">
            <label htmlFor="volta" className="font-medium">
              Data de volta:
            </label>
            <input
              type="date"
              id="volta"
              className="px-3 py-2 text-slate-500 border border-slate-300 bg-slate-50 rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-primary [&::-webkit-calendar-picker-indicator]:hidden"
            />
            <CalendarDays
              size={16}
              className="text-primary absolute right-2 bottom-2.5 pointer-events-none"
            />
          </div>
        )}
        <div className="flex flex-col gap-1 flex-1 relative">
          <label htmlFor="classe" className="font-medium">
            Classe:
          </label>
          <select
            name=""
            id="classe"
            className="py-2 px-3 border text-slate-500 border-slate-300 rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-primary appearance-none"
          >
            <option value="Económica">Económica</option>
            <option value="Executiva">Executiva</option>
          </select>
          <ChevronDown
            size={16}
            className="text-primary absolute right-2 bottom-2.5 pointer-events-none"
          />
        </div>
        <div className="flex flex-col gap-1 flex-1">
          <label htmlFor="passageiros" className="font-medium">
            Passageiros:
          </label>
          <input
            type="number"
            id="passageiros"
            defaultValue={1}
            min={1}
            className="px-3 py-2 text-slate-500 border border-slate-300 bg-slate-50 rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>
      <button className="py-2 px-4 bg-primary font-medium text-center text-white rounded-lg cursor-pointer">
        Pesquisar
      </button>
    </form>
  );
};

export default Form;
