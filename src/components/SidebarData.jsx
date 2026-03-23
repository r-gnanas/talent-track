import React from "react";
import * as FaIcons from "react-icons/fa";
import * as AiIcons from "react-icons/ai";
import * as IoIcons from "react-icons/io";
import * as RiIcons from "react-icons/ri";

export const SidebarData = [
    {
        title: "Dashboard",
        path: "/dashboard",
        icon: <AiIcons.AiFillHome />,
        iconClosed: <RiIcons.RiArrowDownSFill />,
        iconOpened: <RiIcons.RiArrowUpSFill />,

        subNav: [
            {
                title: "Staffing Dashboard",
                path: "/dashboard",
                icon: <IoIcons.IoIosPaper />,
            },
        ],
    },
    {
        title: "Staffing",
        path: "/staffing",
        icon: <IoIcons.IoIosPeople />,
        iconClosed: <RiIcons.RiArrowDownSFill />,
        iconOpened: <RiIcons.RiArrowUpSFill />,

        subNav: [
            {
                title: "Staffing Info",
                path: "/staffing-info",
                icon: <IoIcons.IoIosPerson />,
                cName: "sub-nav",
            },
            {
                title: "Staffing Report",
                path: "/staffing-report",
                icon: <IoIcons.IoIosPaper />,
                cName: "sub-nav",
            },
        ],
    },
];