// import { render,screen } from "@testing-library/react";
// import Login from "../pages/Login";

// test("renders login page",()=>{

// render(<Login/>);

// expect(screen.getByText("Login")).toBeInTheDocument();

// });

import { render,screen } from "@testing-library/react";
import Login from "../src/pages/Login";

test("renders login",()=>{

render(<Login/>);

expect(screen.getByText("Login")).toBeInTheDocument();

});