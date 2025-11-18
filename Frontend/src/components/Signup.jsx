import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const openLoginModal = () => {
    setTimeout(() => {
      document.getElementById("my_modal_3")?.showModal();
    }, 200);
  };

  const onSubmit = (data) => {
    console.log("Signup Data:", data);

   
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-base-200 p-8 rounded-xl shadow-lg space-y-6">

        <h1 className="text-3xl font-bold text-center">Create Account</h1>

        {/* FORM START */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* NAME */}
          <div className="flex flex-col gap-1">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="input input-bordered w-full"
              {...register("name", { required: true })}
            />
            {errors.name && (
              <span className="text-red-500 text-sm">Name is required</span>
            )}
          </div>

          {/* EMAIL */}
          <div className="flex flex-col gap-1">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="input input-bordered w-full"
              {...register("email", { required: true })}
            />
            {errors.email && (
              <span className="text-red-500 text-sm">Email is required</span>
            )}
          </div>

          {/* PASSWORD */}
          <div className="flex flex-col gap-1">
            <label>Password</label>
            <input
              type="password"
              placeholder="Create password"
              className="input input-bordered w-full"
              {...register("password", { required: true })}
            />
            {errors.password && (
              <span className="text-red-500 text-sm">Password is required</span>
            )}
          </div>

          {/* SUBMIT BUTTON */}
          <button type="submit" className="btn btn-primary w-full mt-2">
            Signup
          </button>

        </form>
        {/* FORM END */}

        <p className="text-center text-sm">
          Already have an account?{" "}
          <span
            onClick={() => {
              navigate("/");
              openLoginModal();
            }}
            className="text-primary font-semibold hover:underline cursor-pointer"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
};

export default Signup;
