export function AccountSettings() {
  return (
    <div className="bg-white p-8 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
      <h2 className="text-3xl font-black uppercase bg-red-400 border-4 border-black inline-block px-4 py-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-8 transform rotate-1">
        Account Settings
      </h2>
      <div className="space-y-6 max-w-2xl">
        <div className="flex flex-col gap-2">
          <label className="font-black uppercase text-xl bg-black text-white self-start px-2 py-1">Email</label>
          <input type="email" defaultValue="john.doe@example.com" className="bg-white border-4 border-black p-4 font-bold text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] outline-none focus:bg-yellow-100" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-black uppercase text-xl bg-black text-white self-start px-2 py-1">Password</label>
          <input type="password" defaultValue="********" className="bg-white border-4 border-black p-4 font-bold text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] outline-none focus:bg-yellow-100" />
        </div>
        <button className="bg-yellow-400 border-4 border-black font-black uppercase text-2xl px-8 py-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all mt-4 w-full">
          Save Changes
        </button>
      </div>
    </div>
  );
}
