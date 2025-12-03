import { useLocalStorage, useStartTyping } from "react-use";
import List from "@mui/material/List";
import MemoListItem from "./MemoListItem";
import { memo, useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function MemoList({ searchItem = "" }) {
  const [memoList, setMemoList] = useLocalStorage("memo-list", []);
  const [filteredmemoList, setFilteredMemoList] = useState(memoList);

  useEffect(() => {
    if (searchItem === " ") {
      setFilteredMemoList(memoList);
      return;
    }
    setFilteredMemoList(
      memoList.filter((memoItem) =>
        memoItem.title.toLowerCase().includes(searchItem.toLowerCase())
      )
    );
  }, [searchItem, memoList]);

  function deleteMemo(id) {
    const newMemoList = memoList.filter((memoItem) => memoItem.id !== id);
    setMemoList(newMemoList);

    toast.error("Deleted!", { icon: "🗑️" });
  }

  return (
    <List sx={{ width: "100%", bgcolor: "background.paper" }}>
      {filteredmemoList.map((memoItem) => (
        <MemoListItem
          memoItem={memoItem}
          key={memoItem.id}
          deleteMemo={deleteMemo}
        />
      ))}
    </List>
  );
}
