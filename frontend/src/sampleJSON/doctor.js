const sampleDoctors = [
  {
    _id: "24f8b2a1d4f5c9a1b2c3d4e1",
    name: "Dr. Alice Johnson",
    specialization: "Cardiologist",
    weeklySlots: [
      {
        day: "Monday",
        times: [
          {
            time: "09:00 AM",
            status: "available",
            appointmentId: null,
          },
          {
            time: "10:00 AM",
            status: "booked",
            appointmentId: "64f8b2a1d4f5c9a1b2c3d4e2",
          },
        ],
      },
      {
        day: "Wednesday",
        times: [
          {
            time: "02:00 PM",
            status: "attended",
            appointmentId: "64f8b2a1d4f5c9a1b2c3d4e3",
          },
        ],
      },
    ],
  },
  {
    _id: "74f8b2a1d4f5c9a1b2c3d4e4",
    name: "Dr. Robert Smith",
    specialization: "Dermatologist",
    weeklySlots: [
      {
        day: "Tuesday",
        times: [
          {
            time: "09:30 AM",
            status: "available",
            appointmentId: null,
          },
          {
            time: "10:30 AM",
            status: "no show",
            appointmentId: "64f8b2a1d4f5c9a1b2c3d4e5",
          },
        ],
      },
    ],
  },
  {
    _id: "64f8b2a1d4f5c9a1b2c3d4e6",
    name: "Dr. Emily Carter",
    specialization: "Pediatrician",
    weeklySlots: [
      {
        day: "Thursday",
        times: [
          {
            time: "08:00 AM",
            status: "available",
            appointmentId: null,
          },
          {
            time: "09:00 AM",
            status: "cancelled by user",
            appointmentId: "64f8b2a1d4f5c9a1b2c3d4e7",
          },
        ],
      },
      {
        day: "Saturday",
        times: [
          {
            time: "11:00 AM",
            status: "walk in",
            appointmentId: "64f8b2a1d4f5c9a1b2c3d4e8",
          },
        ],
      },
    ],
  },
  {
    _id: "04f8b2a1d4f5c9a1b2c3d4e1",
    name: "Dr. Alice Johnson",
    specialization: "Cardiologist",
    weeklySlots: [
      {
        day: "Monday",
        times: [
          {
            time: "09:00 AM",
            status: "available",
            appointmentId: null,
          },
          {
            time: "10:00 AM",
            status: "booked",
            appointmentId: "64f8b2a1d4f5c9a1b2c3d4e2",
          },
        ],
      },
      {
        day: "Wednesday",
        times: [
          {
            time: "02:00 PM",
            status: "attended",
            appointmentId: "64f8b2a1d4f5c9a1b2c3d4e3",
          },
        ],
      },
    ],
  },
  {
    _id: "64f5b2a1d4f5c9a1b2c3d4e4",
    name: "Dr. Robert Smith",
    specialization: "Dermatologist",
    weeklySlots: [
      {
        day: "Tuesday",
        times: [
          {
            time: "09:30 AM",
            status: "available",
            appointmentId: null,
          },
          {
            time: "10:30 AM",
            status: "no show",
            appointmentId: "64f8b2a1d4f5c9a1b2c3d4e5",
          },
        ],
      },
    ],
  },
  {
    _id: "64f8b2a1d4f5c9a162c3d4e6",
    name: "Dr. Emily Carter",
    specialization: "Pediatrician",
    weeklySlots: [
      {
        day: "Thursday",
        times: [
          {
            time: "08:00 AM",
            status: "available",
            appointmentId: null,
          },
          {
            time: "09:00 AM",
            status: "cancelled by user",
            appointmentId: "64f8b2a1d4f5c9a1b2c3d4e7",
          },
        ],
      },
      {
        day: "Saturday",
        times: [
          {
            time: "11:00 AM",
            status: "walk in",
            appointmentId: "64f8b2a1d4f5c9a1b2c3d4e8",
          },
        ],
      },
    ],
  },
  {
    _id: "64f8b2a1t4f5c9a1b283d4e6",
    name: "Dr. Emily Carter",
    specialization: "Pediatrician",
    weeklySlots: [
      {
        day: "Thursday",
        times: [
          {
            time: "08:00 AM",
            status: "available",
            appointmentId: null,
          },
          {
            time: "09:00 AM",
            status: "cancelled by user",
            appointmentId: "64f8b2a1d4f5c9a1b2c3d4e7",
          },
        ],
      },
      {
        day: "Saturday",
        times: [
          {
            time: "11:00 AM",
            status: "walk in",
            appointmentId: "64f8b2a1d4f5c9a1b2c3d4e8",
          },
        ],
      },
    ],
  },
  {
    _id: "64f8b2a1d4f5c9a1b2c3d4e4",
    name: "Dr. Robert Smith",
    specialization: "Dermatologist",
    weeklySlots: [
      {
        day: "Tuesday",
        times: [
          {
            time: "09:30 AM",
            status: "available",
            appointmentId: null,
          },
          {
            time: "10:30 AM",
            status: "no show",
            appointmentId: "64f8b2a1d4f5c9a1b2c3d4e5",
          },
        ],
      },
    ],
  },
];

export default sampleDoctors;
