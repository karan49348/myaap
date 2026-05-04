import React, { useEffect, useState } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { useNavigate } from "react-router-dom";

const Home = ({ user }) => {
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [viewDetail, setViewDetail] = useState(null);
  const [search, setSearch] = useState("");
  const [sorting, setSorting] = useState("");
  const [loading, setLoading] = useState(true);
  const [table, setTable] = useState(false);

  const fetchData = async () => {
    const res = await fetch("https://dummyjson.com/users");
    const result = await res.json();
    setData(result.users);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleTable = () => {
    setTable(!table);
  };
  const handleLogOut = () => {
    localStorage.removeItem("currentUser");
    navigate("/Login");
  };

  const filterData = data
    .filter(
      (item) =>
        item.firstName.toLowerCase().includes(search.toLowerCase()) ||
        item.lastName.toLowerCase().includes(search.toLowerCase()) ||
        item.email.toLowerCase().includes(search.toLowerCase()) ||
        item.username.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => {
      if (sorting === "high") return b.age - a.age;
      if (sorting === "low") return a.age - b.age;
      return 0;
    });

  return (
    <div className="min-h-screen gradient-bg p-0">
      {/* Hero Section */}
      <div className="glass pt-32 pb-24 px-6 md:px-12 lg:px-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold gradient-text mb-6 animate-float">
            Welcome to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
              MyApp
            </span>{" "}
            🚀
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Discover amazing users and their stories. Advanced search, sorting,
            and seamless navigation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <div className="glass px-8 py-4 rounded-2xl shadow-xl">
              <span className="text-3xl font-bold gradient-text">
                {data.length || 0}
              </span>
              <span className="text-white/80 block text-sm font-medium">
                Active Users
              </span>
            </div>
            <div className="glass px-8 py-4 rounded-2xl shadow-xl">
              <span className="text-3xl font-bold gradient-text">100%</span>
              <span className="text-white/80 block text-sm font-medium">
                Uptime
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="glass px-8 py-4 rounded-2xl font-semibold text-lg hover:scale-105 shadow-xl transition-all bg-white/20">
              👥 Browse Users
            </button>
            <button className="gradient-text text-lg font-semibold px-8 py-4 rounded-2xl hover:scale-105 transition-all border-2 border-white/30">
              🚀 Explore Features
            </button>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="sticky top-24 z-40 mx-6 lg:mx-12 -mt-8">
        <div className="glass backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-6 lg:p-8 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4 flex-1">
            <select
              onChange={(e) => setSorting(e.target.value)}
              className="glass px-6 py-3 rounded-2xl text-sm focus:outline-none focus:ring-2 ring-blue-400/50 transition-all w-full sm:w-auto"
            >
              <option value="">Sort by Age</option>
              <option value="high">High to Low</option>
              <option value="low">Low to High</option>
            </select>

            <div className="relative flex-1 min-w-[200px]">
              <input
                type="search"
                placeholder="🔍 Search users by name, email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-6 py-3 rounded-2xl glass focus:outline-none focus:ring-2 ring-blue-500/50 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 flex-shrink-0">
            <button
              onClick={handleTable}
              className="glass px-6 py-3 rounded-2xl font-semibold hover:shadow-xl transition-all flex items-center gap-2"
            >
              {table ? "📊 Cards" : "📋 Table"}
            </button>

            <button
              onClick={handleLogOut}
              className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-8 py-3 rounded-2xl font-semibold shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-5xl mt-50">Loading....</div>
      ) : table ? (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-xl shadow-md">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3 text-left">ID</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Age</th>
                <th className="p-3 text-left">Gender</th>
                <th className="p-3 text-left">Action</th>
              </tr>
            </thead>

            <tbody>
              {filterData.map((item) => (
                <tr key={item.id} className="border-b hover:bg-gray-100">
                  <td className="p-3">{item.id}</td>
                  <td className="p-3">
                    {item.firstName} {item.lastName}
                  </td>
                  <td className="p-3">{item.email}</td>
                  <td className="p-3">{item.age}</td>
                  <td className="p-3 capitalize">{item.gender}</td>
                  <td className="p-3 space-x-2">
                    <button
                      onClick={() => navigate(`/recipes/${item.id}`)}
                      className="bg-blue-400 px-3 py-1 rounded text-white cursor-pointer"
                    >
                      Recipes
                    </button>
                    <button
                      onClick={() => navigate(`/carts/${item.id}`)}
                      className="bg-red-400 px-3 py-1 rounded text-white cursor-pointer"
                    >
                      Cart
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex flex-wrap gap-7 justify-center">
          {filterData.map((item) => (
            <div
              key={item.id}
              className="bg-white w-1/4 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col self-start"
            >
              <div className="flex justify-center items-center h-44 bg-gray-50">
                <LazyLoadImage
                  alt="image"
                  effect="blur"
                  wrapperProps={{
                    style: { transitionDelay: "1s" },
                  }}
                  src={user.find((u) => u.id === item.id)?.image}
                  className="w-full rounded-full border"
                />
              </div>

              <div className="p-4 space-y-2">
                <p>
                  <span className="font-semibold">Id: </span>
                  {item.id}
                </p>
                <p>
                  <span className="font-semibold">Name: </span>
                  {item.firstName} {item.lastName}
                </p>
                <p>
                  <span className="font-semibold">Email: </span>
                  {item.email}
                </p>
                <p>
                  <span className="font-semibold">Age: </span>
                  {item.age}
                </p>
                <p>
                  <span className="font-semibold">Gender: </span>
                  {item.gender}
                </p>
              </div>

              <div className="px-4 pb-4">
                <button
                  onClick={() =>
                    setViewDetail(viewDetail === item.id ? null : item.id)
                  }
                  className="w-full py-2 bg-green-400 rounded text-white cursor-pointer"
                >
                  {viewDetail === item.id ? "Hide Details" : "View Details"}
                </button>

                {viewDetail === item.id && (
                  <div className="mt-3 text-sm space-y-2 border-t pt-3">
                    <p>
                      <span className="font-semibold">Phone: </span>
                      {item.phone}
                    </p>
                    <p>
                      <span className="font-semibold">Username: </span>
                      {item.username}
                    </p>
                    <p>
                      <span className="font-semibold">Blood Group: </span>
                      {item.bloodGroup}
                    </p>
                    <p>
                      <span className="font-semibold">Country: </span>
                      {item.address.country}
                    </p>
                    <p>
                      <span className="font-semibold">Address: </span>
                      {item.address?.address}, {item.address?.city},{" "}
                      {item.address?.state}
                    </p>
                    <p>
                      <span className="font-semibold">Company: </span>
                      {item.company?.name}
                    </p>
                    <p>
                      <span className="font-semibold">Department: </span>
                      {item.company?.department}
                    </p>
                    <p>
                      <span className="font-semibold">Title: </span>
                      {item.company?.title}
                    </p>
                    <p>
                      <span className="font-semibold">University: </span>
                      {item.university}
                    </p>

                    <button
                      onClick={() => navigate(`/recipes/${item.id}`)}
                      className="w-full py-2 bg-blue-400 rounded text-white cursor-pointer"
                    >
                      View Recipes
                    </button>

                    <button
                      onClick={() => navigate(`/carts/${item.id}`)}
                      className="w-full py-2 bg-red-400 rounded text-white cursor-pointer"
                    >
                      View Cart
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
