import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import { useLocalStorage } from "react-use";
import toast from "react-hot-toast";
function Add() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [_memoList, setMemoList] = useLocalStorage("memo-list", []);

  function appMemo() {
    setMemoList((memoList) => {
      return [...memoList, { id: Date.now(), title, body: content, dueDate }];
    });

    toast("success", {
      icon: "👏",
    });
    setTitle("");
    setContent("");
    setDueDate("");
  }

  return (
    <form style={{ textAlign: "center" }}>
      <TextField
        id="outlined-basic"
        label="Title"
        variant="outlined"
        style={{ marginBottom: "10px" }}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />
      <TextField
        id="outlined-multiline-static"
        label="content"
        multiline
        rows={4}
        style={{ marginBottom: "10px" }}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <br />
      <TextField
        id="due-date"
        label="Due Date"
        type="date"
        variant="outlined"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        InputLabelProps={{ shrink: true }}
        style={{ marginBottom: "10px" }}
      />
      <br />
      <Button variant="contained" onClick={appMemo}>
        Add
      </Button>
    </form>
  );
}
export default Add;
