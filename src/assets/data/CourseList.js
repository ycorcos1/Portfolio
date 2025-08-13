// src/components/Course.js
import cloudcomputing from "../images/etc/course/cloudcomputing.jpg";
import softwareengineering from "../images/etc/course/softwareengineering.jpg";
import webandtech from "../images/etc/course/webandtech.jpg";
import parsetree from "../images/etc/course/parsetree.jpg";

export const CourseList = [
  {
    name: "Cloud Computing",
    image: cloudcomputing,
    topics:
      "Basic concepts of cloud computing; Cloud computing technologies; On-hands project experience using AWS Cloud.",
  },
  {
    name: "Software Engineering",
    image: softwareengineering,
    topics:
      "Process models; Agile methods; Requirements engineering; System modeling; Architectural design; Design and implementation; Testing and evolution; Design patterns; Principles of object-oriented programming design; Data structures.",
  },
  {
    name: "Internet & Web Technologies",
    image: webandtech,
    topics:
      "Networking infrastructure; TCP/IP internet model; Cloud technology and software; REST API infrastructure and integration; Packet structures; Client and server communications; Communications protocols.",
  },
  {
    name: "Designs & Analysis Algorithms",
    image: parsetree,
    topics:
      "Introduction to advanced algorithms; Basic and advanced search techniques; Min-max and alpha-beta parse trees.",
  },
];
