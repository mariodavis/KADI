"use client";

export default function VoterForm() {
  return (
    <form>
      <label htmlFor="idNumber">ID Number</label>
      <input id="idNumber" name="idNumber" type="text" />
      <label htmlFor="surname">Surname</label>
      <input id="surname" name="surname" type="text" />
      <button type="submit">Verify</button>
    </form>
  );
}
