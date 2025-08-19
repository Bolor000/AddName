import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";

export const EditUserDialog = ({
  isEditDialogOpen,
  handleEditDiaglog,
  data,
  setData,
  selectedUser,
}) => {
  const [inputValues, setInputValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const handleInputValue = (e) => {
    const { name, value } = e.target;

    if (name === "firstName") {
      setInputValues({ ...inputValues, firstName: value });
    } else if (name === "lastname") {
      setInputValues({ ...inputValues, lastName: value });
    } else if (name === "email") {
      setInputValues({ ...inputValues, email: value });
    }
  };

  console.log(selectedUser.id);

  const userid = selectedUser.id;
  const putUser = async () => {
    await fetch(`/api/users/${userid}`, {
      method: "PUT",
      body: JSON.stringify({
        lastname: inputValues.lastName,
        firstname: inputValues.firstName,
        email: inputValues.email,
      }),
    });
  };

  return (
    <Dialog open={isEditDialogOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit user</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="firstname">Firstname</Label>
            <Input
              name="firstName"
              value={inputValues.firstName}
              onChange={handleInputValue}
              id="firstname"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="lastname">Lastname</Label>
            <Input
              name="lastname"
              value={inputValues.lastname}
              onChange={handleInputValue}
              id="lastname"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              name="email"
              value={inputValues.email}
              onChange={handleInputValue}
              id="email"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" type="button" onClick={handleEditDiaglog}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              putUser();
            }}
            type="submit"
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
