import { useState } from "react";

function Register({ setUsers }) {
  const [role, setRole] = useState("");  

  const handleSubmit = (e) => {
    e.preventDefault();

    const newUser = {
      name: e.target.fullName.value,
      emailId: e.target.emailId.value,
      password: e.target.password.value,
      role: e.target.role.value,
      status: "Active",
    };
    setUsers((prev) => [...prev, newUser]);


    alert("User registered successfully!");

  };

  return (
      <div className="flex flex-row justify-between  m-12.5">
        <div className=" p-10 ">
          <img src="../assets/HeroImage.png" alt="" />

          <h1> Hero section </h1>
          <p className="text-justify w-250 mr-25 pr-20">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Harum, fuga, veniam quas, quod excepturi reprehenderit iure non aliquid sint quisquam impedit ducimus voluptatem obcaecati debitis exercitationem cupiditate? Officia accusantium quis quo in eligendi. At ratione ullam alias ipsum, reprehenderit sapiente eligendi aliquid excepturi minima, minus mollitia veritatis libero, blanditiis dolorum cumque exercitationem debitis. Tenetur saepe facere est deleniti repellendus cum unde? Consequuntur corrupti nesciunt blanditiis. Beatae aliquid dolorum culpa optio unde a esse cumque aliquam quasi, ratione odit vitae illo rerum delectus ducimus praesentium eveniet assumenda eligendi? Pariatur eligendi reiciendis consequatur et iste! Quibusdam illum praesentium itaque soluta veritatis voluptas qui, at autem magni facere laudantium sunt, rem dignissimos amet accusantium in, </p>
        </div>
      <div>
    <form onSubmit={handleSubmit} className="p-4 space-y-4 mr-25">
      <h1 className="text-2xl font-bold">Sign Up</h1>

      {/* Dropdown for role */}
      <select
        name="role"
        id="role"
        className="border p-2 w-full"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="" hidden>
          Select role
        </option>
        <option value="client">Client (Requests required Services)</option>
        <option value="vendor">Vendor (Provide Services to Clients)</option>
      </select>

      {/* Conditional field */}
      <input
        type="text"
        name="fullName"
        placeholder={role === "vendor" ? "Company Name" : "Full Name"}
        className="border p-2 w-full"
      />

      <input type="email" name="emailId" placeholder="Email" className="border p-2 w-full" />
      <input type="password" name="password" placeholder="Password" className="border p-2 w-full" />
      <input type="password" name="confirmpassword" placeholder="Reenter the Password" className="border p-2 w-full" />

      <button type="submit" className="bg-amber-500 text-white px-4 py-2 rounded w-full">
        Sign Up
      </button>
    </form>
    </div>
    </div>
  );
}

export default Register;
