import * as React from "react";

export const EmailTemplate = ({
  firstName,
  email,
  phone,
  eventDate,
  message,
}) => (
  <div>
    <h2>You just received a new client message</h2>
    <p>
      <span>First name: </span> <strong>{firstName}</strong>
    </p>
    <p>
      <span>Email: </span> <strong>{email}</strong>
    </p>
    <p>
      <span>Phone: </span> <strong>{phone}</strong>
    </p>
    <p>
      <span>Event date: </span> <strong>{eventDate}</strong>
    </p>
    <p>
      <span>Message: </span> <strong>{message}</strong>
    </p>
  </div>
);
