# LAB 7

> **Nguồn**: Đề bài gốc tại `docs/labs/docx/Lab 7.docx`


## MỤC TIÊU:


Kết thúc bài thực hành này bạn có khả năng

Hiểu cách sử dụng useContext để chia sẻ trạng thái toàn cục giữa các component.

Kết hợp useContext với useState để quản lý trạng thái.

Hiểu cách sử dụng useReducer để quản lý trạng thái phức tạp hơn.

Kết hợp useReducer với useContext để thực hiện quản lý trạng thái toàn cục và API call.


## NỘI DUNG



### PHẦN I: useContext - Quản lý trạng thái toàn cục



#### Bài 1 Sử dụng useContext để chia sẻ trạng thái toàn cục ( 2 điểm ):


Yêu cầu:

1. Tạo một context tên là UserContext và cung cấp giá trị cho context này bằng useState.

2. Tạo một component UserProvider để cung cấp context.

3. Tạo component Profile để tiêu thụ giá trị context và hiển thị thông tin người dùng.

4. Cung cấp chức năng thay đổi tên người dùng khi nhấn nút.

Hướng dẫn

Tạo file src/labs/lab-7/Bai1.jsx với nội dung sau:

import React, { createContext, useState, useContext } from "react";

import { Button, Container } from "react-bootstrap";

const UserContext = createContext();

function UserProvider({ children }) {

const [user, setUser] = useState({ name: "John Doe" });

const changeName = (newName) => {

setUser({ name: newName });

};

return <UserContext.Provider value={{ user, changeName }}>{children}</UserContext.Provider>;

}

function Profile() {

const { user, changeName } = useContext(UserContext);

return (

<Container className="mt-5 text-center">

<h2>{`Hello, ${user.name}`}</h2>

<Button variant="primary" onClick={() => changeName("Jane Doe")}>

Change Name to Jane

</Button>

</Container>

);

}

function Bai1() {

return (

<UserProvider>

<Profile />

</UserProvider>

);

}

export default Bai1;


#### Bài 2 Kết hợp useContext và useState để thay đổi trạng thái người dùng( 2 điểm ):


Yêu cầu:

1. Tạo một context với useState để lưu trữ thông tin người dùng (tên và tuổi).

2. Tạo component UserDetails để hiển thị thông tin người dùng.

3.Tạo chức năng thay đổi tên người dùng và tuổi người dùng trong context khi nhấn nút.

Hướng dẫn

Tạo file src/labs/lab-7/Bai2.jsx với nội dung sau:

import React, { createContext, useState, useContext } from "react";

import { Button, Container } from "react-bootstrap";

const UserContext = createContext();

function UserProvider({ children }) {

const [user, setUser] = useState({ name: "John Doe", age: 30 });

const changeName = (newName) => {

setUser({ ...user, name: newName });

};

const changeAge = (newAge) => {

setUser({ ...user, age: newAge });

};

return (

<UserContext.Provider value={{ user, changeName, changeAge }}>

{children}

</UserContext.Provider>

);

}

function UserDetails() {

const { user, changeName, changeAge } = useContext(UserContext);

return (

<Container className="mt-5 text-center">

<h2>Name: {user.name}</h2>

<h3>Age: {user.age}</h3>

<Button variant="primary" onClick={() => changeName("Jane Smith")}>

Change Name to Jane

</Button>

<Button variant="secondary" onClick={() => changeAge(25)} className="ms-2">

Change Age to 25

</Button>

</Container>

);

}

function Bai2() {

return (

<UserProvider>

<UserDetails />

</UserProvider>

);

}

export default Bai2;


### PHẦN II: useReducer - Quản lý trạng thái phức tạp



#### Bài 3 Quản lý trạng thái người dùng với useReducer ( 3 điểm ):


Yêu cầu:

1. Tạo một reducer function để quản lý trạng thái người dùng.

2. Sử dụng useReducer để quản lý trạng thái toàn cục.

3. Cung cấp chức năng thay đổi giá trị tên người dùng và tuổi người dùng bằng cách dispatch action.

4. Hiển thị trạng thái người dùng và cho phép thay đổi thông qua các button.

Hướng dẫn:

Tạo file src/labs/lab-7/Bai3.jsx với nội dung sau:

import React, { useReducer } from "react";

import { Button, Container } from "react-bootstrap";

const userReducer = (state, action) => {

switch (action.type) {

case "CHANGE_NAME":

return { ...state, name: action.payload };

case "CHANGE_AGE":

return { ...state, age: action.payload };

default:

return state;

}

};

function Bai3() {

const [user, dispatch] = useReducer(userReducer, { name: "John Doe", age: 30 });

return (

<Container className="mt-5 text-center">

<h2>Name: {user.name}</h2>

<h3>Age: {user.age}</h3>

<Button variant="primary"

onClick={() => dispatch({ type: "CHANGE_NAME", payload: "Jane Smith" })}

>Change Name to Jane</Button>

<Button variant="secondary"

onClick={() => dispatch({ type: "CHANGE_AGE", payload: 25 })}

className="ms-2"

> Change Age to 25 </Button>

</Container>

);

}

export default Bai3;


#### Bài 4 Kết hợp useReducer và useContext để quản lý trạng thái toàn cục ( 3 điểm ):


Yêu cầu:

1. Tạo một context sử dụng useReducer để quản lý trạng thái phức tạp.

2. Sử dụng useContext trong các component con để tiêu thụ giá trị context.

3. Thực hiện API call (dùng fetch hoặc axios) trong reducer để lấy dữ liệu người dùng từ server.

4. Hiển thị thông tin người dùng trong component con và cho phép thay đổi thông tin qua các button.

Hướng dẫn

Tao file src/labs/lab-7/Bai4.jsx:

import React, { createContext, useReducer, useContext, useEffect } from "react";

import { Button, Container } from "react-bootstrap";

import axios from "axios";

const UserContext = createContext();

const userReducer = (state, action) => {

switch (action.type) {

case "SET_USER":

return { ...state, user: action.payload };

default:

return state;

}

};

function UserProvider({ children }) {

const [state, dispatch] = useReducer(userReducer, { user: null });

const fetchUser = async () => {

try {

const response = await axios.get("https://jsonplaceholder.typicode.com/users/1");

dispatch({ type: "SET_USER", payload: response.data });

} catch (error) {

console.error("Error fetching user data", error);

}

};

useEffect(() => {

fetchUser();

}, []);

return <UserContext.Provider value={{ state, dispatch }}>{children}</UserContext.Provider>;

}

function UserDetails() {

const { state } = useContext(UserContext);

return (

<Container className="mt-5 text-center">

{state.user ? (

<>

<h2>Name: {state.user.name}</h2>

<h3>Email: {state.user.email}</h3>

<Button variant="primary">Update Info</Button>

</>

) : (

<p>Loading user data...</p>

)}

</Container>

);

}

function Bai4() {

return (

<UserProvider>

<UserDetails />

</UserProvider>

);

}

export default Bai4;


#### Bài 5: Giảng viên cho thêm


** Giảng viên có thể cho các bài tập phù hợp phục vụ assignment.

*** Yêu cầu nộp bài:

SV nén file (hoặc share thư mục google drive ) bao gồm các yêu cầu đã thực hiện

trên, nộp LMS đúng thời gian quy định của giảng viên. KHÔNG NỘP BÀI COI NHƯ KHÔNG CÓ ĐIỂM

- Hết ---