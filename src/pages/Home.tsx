
const Home = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200">
      <div className="bg-white shadow-xl rounded-xl border p-10 max-w-md w-full flex flex-col items-center">
        <h1 className="text-3xl font-bold mb-4 text-blue-800">Welcome Home!</h1>
        <p className="text-gray-700 mb-8 text-center">
          You have successfully logged in.<br />
          This is a sample Home page.
        </p>
      </div>
    </div>
  );
};
export default Home;
