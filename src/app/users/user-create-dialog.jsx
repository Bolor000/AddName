"use client";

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

export const UserCreateDialog = ({ createModalOpen, setCreateModalOpen, setData, data }) => {
  const [inputValues, setInputValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });
  

  const handleInputValue = (e) => {
    const { name, value } = e.target;

    if (name === "firstName") {
      setInputValues({ ...inputValues, firstName: value });
    } else if (name === "lastName") {
      setInputValues({ ...inputValues, lastName: value });
    } else if (name === "email") {
      setInputValues({ ...inputValues, email: value });
    }
  };

  const addedUser = async () => {
    await fetch("/api/users", {
      method: "POST",
      body: JSON.stringify({
        lastname: inputValues.lastName,
        firstname: inputValues.firstName,                                       
        email: inputValues.email,
      }),
    });
    const userJSON = await fetch("/api/users");
    const users = await userJSON.json();
    setData(users);
    setCreateModalOpen(false);

    
  };

  console.log(inputValues);

  return (
    <Dialog open={createModalOpen} onOpenChange={setCreateModalOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create user</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div>
            <Label htmlFor="firstName">First Name</Label>
            <Input
              id="firstName"
              name="firstName"
              value={inputValues.firstName}
              onChange={handleInputValue}
            />
          </div>
          <div>
            <Label htmlFor="lastName">Last Name</Label>
            <Input
              id="lastName"
              name="lastName"
              value={inputValues.lastName}
              onChange={handleInputValue}
            />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              value={inputValues.email}
              onChange={handleInputValue}
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={() => addedUser()}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
