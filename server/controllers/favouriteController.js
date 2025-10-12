export const favouriteController = (req, res) => {
  const person = [
    {
      name: "James Mukuvi Ngandu",
      age: 22,
      university: "University of Eldoret",
    },
    {
      name: "Vincent Mutua Mbuve",
      age: 23,
      university: "University of Nairobi",
    },
  ];
  res.json(person);
};
