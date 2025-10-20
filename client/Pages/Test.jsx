import { Blog } from "./Blog";

export const Test = () => {
  const lists = [1, 2, 3, 4, 5, 6];

  const listsMapped = lists.map((list) => {
    return list * list + " ,";
  });
  const listFiltered = lists.filter((list) => {
    return list > 2;
  });
  return (
    <div>
      {/* {listsMapped},{listFiltered} */}
      {listFiltered}
    </div>
  );
};
