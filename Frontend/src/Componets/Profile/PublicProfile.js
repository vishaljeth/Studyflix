import React, { useEffect, useRef, useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import GitHubGraph from "./GitHubGraph";
import axios from "axios";
import NotFound from "../Nopage/NotFound";
import { AnimatePresence, motion } from "framer-motion";

export default function PublicProfile() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const username = params.get("username");
  const checklogin = sessionStorage.getItem("userID");
  const [userdata, setuserdata] = useState([]);
  const [userID, setuserID] = useState("");
  const [con, setCon] = useState([]);
  const [courses, setCourses] = useState([]);
  const [isloading, setisloading] = useState(true);
  const [open, setopen] = useState(false);
  const openMenu = () => {
    setopen(!open);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userRes = await axios.get(
          `http://localhost:3001/auth/getProfile/${username}`
        );
        if (userRes.data && userRes.data.length > 0) {
          const user = userRes.data[0];
          setuserdata(user);
          setuserID(user._id);
        }
      } catch (error) {
        // Handle error
      }
    };

    fetchData();
  }, [username]);

  useEffect(() => {
    const fetchConnections = async () => {
      try {
        const graphRes = await axios.get(
          `http://localhost:3001/auth/getGraph/${userID}`
        );
        if (graphRes.data) {
          const filteredData = graphRes.data.data.filter(item => item.ReqID !== userID);
          setCon(filteredData);
        }
      } catch (error) {
        // Handle error
      }
    };

    if (userID) {
      fetchConnections();
    }
  }, [userID]);

  let contributions = con?.map((item) => {
    let year = new Date(item.createdAt).getFullYear();
    let month = new Date(item.createdAt).getMonth() + 1;
    let date = new Date(item?.createdAt).getDate();
    let createdat = year + "-" + month + "-" + date;
    return { date: createdat, count: 1 };
  });

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const courseRes = await axios.get(
          `http://localhost:3001/auth/getCourse/${userID}`
        );
        if (courseRes.data) {
          setCourses(courseRes.data.data);
          setisloading(false);
        }
      } catch (error) {
        setisloading(false);
        // Handle error
      }
    };

    if (userID) {
      fetchCourses();
    }
  }, [userID]);
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const handleClickOutside = (event) => {
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      setIsMenuOpen(false);
    }
  };
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>    
      <div
        className="bg-gray-900"
        style={{ minHeight: "100vh", height: "auto" ,background: '#89ABE3' }}
      >
        <nav className="bg-grey text-white border-gray-200 py-2.5 dark:bg-gray-900 ">
          <div className="flex flex-wrap items-center justify-between max-w-screen-xl px-4 mx-auto mt-3">
            <Link to="/" className="flex items-center">
              <img src="/GSlogo.png" className="h-16 mr-3 sm:h-16" alt="Logo" />
            </Link>
            <div className="flex items-center lg:order-2">
              {checklogin === null ? (
                <Link
                  to="/Auth"
                  className="text-white bg-purple-700 hover:bg-purple-800 focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 sm:mr-2 lg:mr-0 dark:bg-purple-600 dark:hover:bg-purple-700 focus:outline-none dark:focus:ring-purple-800"
                  style={{color:'#fff'}}
                >
                  Login
                </Link>
              ) : (
                <div className="relative" ref={menuRef}>
                  <div onClick={toggleMenu}>
                    <i className="fas fa-user-circle text-2xl cursor-pointer"></i>
                  </div>
                  {isMenuOpen && (
                    <div className="absolute bottom-0 top-8 left--5 right-5 shadow-lg h-auto w-auto z-10 text-base list-none bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700">
                      <div
                        className="flex flex-col space-y-2 py-2 p-4 text-black"
                        style={{
                          background: "#1f2937",
                          border: "none",
                          borderRadius: "10px",
                        }}
                      >
                        <Link to={`/publicprofile/?username=${username}`}>
                          <button className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200" style={{color:'#fff'}}>
                            My Profile
                          </button>
                        </Link>
                        <button
                          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200"
                          style={{color:'#fff'}}
                          onClick={() => {
                            sessionStorage.clear();
                            navigate("/");
                          }}
                        >
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
              <button
                type="button"
                className="inline-flex items-center p-2 ml-1 text-sm text-gray-500 rounded-lg lg:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600 "
                onClick={openMenu}
              >
                <span className="sr-only">Open main menu</span>
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                <svg
                  className="hidden w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
            <div
              className="items-center justify-between hidden w-full lg:flex lg:w-auto lg:order-1"
              id="mobile-menu-2"
            >
                <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                <li>
                  <Link
                    to="/courses"
                    className="home-nav-link hover:text-gray-300 block py-2 pl-3 pr-4 text-white bg-purple-700 rounded lg:bg-transparent lg:p-0 dark:text-white"
                  >
                    All Courses
                  </Link>
                </li>                
                <li>
                  <Link
                    to="/MyCourses"
                    className="home-nav-link hover:text-gray-300 block py-2 pl-3 pr-4 text-white bg-purple-700 rounded lg:bg-transparent lg:p-0 dark:text-white"
                  >
                    My Courses
                  </Link>
                </li>                
                <li>
                  <Link
                    to="/modulator"
                    className="home-nav-link hover:text-gray-300 block py-2 pl-3 pr-4 text-white bg-purple-700 rounded lg:bg-transparent lg:p-0 dark:text-white"
                  >
                    Modulate Courses
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          {open && (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed left-0 shadow-4xl right-0 top-[4.5rem] p-5 pt-0 bg-gray-900 border-b border-b-white/20"
          >
            <ul className="grid gap-2">
              <motion.li
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: 0.1 + 1 / 10,
                }}
                className="w-full p-[0.08rem] rounded-xl bg-gradient-to-tr from-neutral-800 via-neutral-950 to-neutral-700"
              >
                <Link
                  onClick={() => setopen((prev) => !prev)}
                  className={
                    "flex items-center justify-between w-full p-5 rounded-xl bg-gray-700"
                  }
                  to="/courses"
                >
                  <span className="flex gap-1 text-lg">{"Courses"}</span>
                  {/* <div className="w-12">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"><path d="M320 32c-8.1 0-16.1 1.4-23.7 4.1L15.8 137.4C6.3 140.9 0 149.9 0 160s6.3 19.1 15.8 22.6l57.9 20.9C57.3 229.3 48 259.8 48 291.9v28.1c0 28.4-10.8 57.7-22.3 80.8c-6.5 13-13.9 25.8-22.5 37.6C0 442.7-.9 448.3 .9 453.4s6 8.9 11.2 10.2l64 16c4.2 1.1 8.7 .3 12.4-2s6.3-6.1 7.1-10.4c8.6-42.8 4.3-81.2-2.1-108.7C90.3 344.3 86 329.8 80 316.5V291.9c0-30.2 10.2-58.7 27.9-81.5c12.9-15.5 29.6-28 49.2-35.7l157-61.7c8.2-3.2 17.5 .8 20.7 9s-.8 17.5-9 20.7l-157 61.7c-12.4 4.9-23.3 12.4-32.2 21.6l159.6 57.6c7.6 2.7 15.6 4.1 23.7 4.1s16.1-1.4 23.7-4.1L624.2 182.6c9.5-3.4 15.8-12.5 15.8-22.6s-6.3-19.1-15.8-22.6L343.7 36.1C336.1 33.4 328.1 32 320 32zM128 408c0 35.3 86 72 192 72s192-36.7 192-72L496.7 262.6 354.5 314c-11.1 4-22.8 6-34.5 6s-23.5-2-34.5-6L143.3 262.6 128 408z"/></svg>
                  </div> */}
                  </Link>
              </motion.li>
              <motion.li
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: 0.1 + 1 / 10,
                }}
                className="w-full p-[0.08rem] rounded-xl bg-gradient-to-tr from-neutral-800 via-neutral-950 to-neutral-700"
              >
                <Link
                  onClick={() => setopen((prev) => !prev)}
                  className={
                    "flex items-center justify-between w-full p-5 rounded-xl bg-gray-700"
                  }
                  to="/MyCourses"
                >
                  <span className="flex gap-1 text-lg">{"My Courses"}</span>
                  {/* <div className="w-12">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"><path d="M320 32c-8.1 0-16.1 1.4-23.7 4.1L15.8 137.4C6.3 140.9 0 149.9 0 160s6.3 19.1 15.8 22.6l57.9 20.9C57.3 229.3 48 259.8 48 291.9v28.1c0 28.4-10.8 57.7-22.3 80.8c-6.5 13-13.9 25.8-22.5 37.6C0 442.7-.9 448.3 .9 453.4s6 8.9 11.2 10.2l64 16c4.2 1.1 8.7 .3 12.4-2s6.3-6.1 7.1-10.4c8.6-42.8 4.3-81.2-2.1-108.7C90.3 344.3 86 329.8 80 316.5V291.9c0-30.2 10.2-58.7 27.9-81.5c12.9-15.5 29.6-28 49.2-35.7l157-61.7c8.2-3.2 17.5 .8 20.7 9s-.8 17.5-9 20.7l-157 61.7c-12.4 4.9-23.3 12.4-32.2 21.6l159.6 57.6c7.6 2.7 15.6 4.1 23.7 4.1s16.1-1.4 23.7-4.1L624.2 182.6c9.5-3.4 15.8-12.5 15.8-22.6s-6.3-19.1-15.8-22.6L343.7 36.1C336.1 33.4 328.1 32 320 32zM128 408c0 35.3 86 72 192 72s192-36.7 192-72L496.7 262.6 354.5 314c-11.1 4-22.8 6-34.5 6s-23.5-2-34.5-6L143.3 262.6 128 408z"/></svg>
                  </div> */}
                  </Link>
              </motion.li>
              <motion.li
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: 0.1 + 1 / 10,
                }}
                className="w-full p-[0.08rem] rounded-xl bg-gradient-to-tr from-neutral-800 via-neutral-950 to-neutral-700"
              >
                <Link
                  onClick={() => setopen((prev) => !prev)}
                  className={
                    "flex items-center justify-between w-full p-5 rounded-xl bg-gray-700"
                  }
                  to="/modulator"
                >
                  <span className="flex gap-1 text-lg">{"Modulate courses"}</span>
                  {/* <div className="w-12">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"><path d="M320 32c-8.1 0-16.1 1.4-23.7 4.1L15.8 137.4C6.3 140.9 0 149.9 0 160s6.3 19.1 15.8 22.6l57.9 20.9C57.3 229.3 48 259.8 48 291.9v28.1c0 28.4-10.8 57.7-22.3 80.8c-6.5 13-13.9 25.8-22.5 37.6C0 442.7-.9 448.3 .9 453.4s6 8.9 11.2 10.2l64 16c4.2 1.1 8.7 .3 12.4-2s6.3-6.1 7.1-10.4c8.6-42.8 4.3-81.2-2.1-108.7C90.3 344.3 86 329.8 80 316.5V291.9c0-30.2 10.2-58.7 27.9-81.5c12.9-15.5 29.6-28 49.2-35.7l157-61.7c8.2-3.2 17.5 .8 20.7 9s-.8 17.5-9 20.7l-157 61.7c-12.4 4.9-23.3 12.4-32.2 21.6l159.6 57.6c7.6 2.7 15.6 4.1 23.7 4.1s16.1-1.4 23.7-4.1L624.2 182.6c9.5-3.4 15.8-12.5 15.8-22.6s-6.3-19.1-15.8-22.6L343.7 36.1C336.1 33.4 328.1 32 320 32zM128 408c0 35.3 86 72 192 72s192-36.7 192-72L496.7 262.6 354.5 314c-11.1 4-22.8 6-34.5 6s-23.5-2-34.5-6L143.3 262.6 128 408z"/></svg>
                  </div> */}
                  </Link>
              </motion.li>
            </ul>
          </motion.div>
        </AnimatePresence>
      )}
        </nav>
        {isloading ? <div className="spinner"/> :
        <div
          className="container mx-auto p-8 text-white bg-gray-900"
          style={{ width: "70%",background: '#89ABE3' }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg overflow-hidden" style={{background:'#2B3A67'}}>
              <div className="flex items-center space-x-4">
                <div className="rounded-full bg-gray-700 w-28 h-28 flex items-center justify-center text-4xl text-white">
                  {userdata?.FirstName?.substring(0, 1) +
                    userdata?.LastName?.substring(0, 1)}
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-gray-500 text-lg sm:text-xl">
                    Name:
                  </span>
                  <span className="font-semibold text-lg sm:text-xl">
                    {userdata?.FirstName + " " + userdata?.LastName}
                  </span>
                  <span className="font-semibold text-gray-500 text-lg sm:text-xl">
                    Email:
                  </span>
                  <span className="font-semibold text-lg sm:text-xl">
                    {userdata?.Email}
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg flex flex-col justify-center items-center" style={{background:'#2B3A67'}}>
              <div className="text-center text-xl sm:text-2xl mb-4">
                Total Contributions:
              </div>
              <div className="text-center">
                <div className="text-6xl font-bold">{con?.length}</div>
              </div>
            </div>
          </div>

          <div
            className="bg-gray-800 p-6 rounded-lg shadow-lg mt-8"
            style={{ height: "fit-content", background:'#2B3A67'}}
          >
            <GitHubGraph contributions={contributions} />
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg mt-8" style={{background:'#2B3A67'}}>
            <h1 align="center" style={{ fontSize: "1.5rem" }}>
              {userdata?.Username + "`s"} Courses
            </h1>
            <div className="mt-8 px-4 sm:px-10">
              {isloading && <div className="spinner text-center" />}
              {!isloading && courses.length === 0 && <NotFound />}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-center">
                {courses?.map((c) => {
                  return (
                    <div
                      key={c?._id}
                      className="home-card rounded-lg overflow-hidden shadow-lg bg-gray-900"
                      style={{ borderRadius: 20,background:'#D1D5DB' }}
                    >
                      <img
                        src={c?.imageLink}
                        alt="Placeholder"
                        className="w-full"
                        style={{ maxHeight: "100px" }}
                      />
                      <div className="p-4" style={{color:'#000'}}>
                        <h3 className="text-lg font-semibold mb-2">
                          {c?.title}
                        </h3>
                        <p className="text-gray-400">
                          {c?.description?.substring(0, 80)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          
        </div>
        }
      </div>
    </>
  );
}
