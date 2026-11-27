# LAB 5

> **Nguồn**: Đề bài gốc tại `docs/labs/docx/Lab 5.docx`


## MỤC TIÊU:


Kết thúc bài thực hành này bạn có khả năng

Hiểu và sử dụng useEffect để quản lý lifecycle của components.

Biết cách sử dụng dependencies trong useEffect và hiểu các trường hợp sử dụng.

Thực hiện các yêu cầu API cơ bản (GET, POST, PUT, DELETE) với Axios.


## NỘI DUNG



### PHẦN I: useEffect - Quản lý Lifecycle Components



#### Bài 1: Cài đặt json-server ( 2 điểm ):


Để làm việc với json-server trong các bài lab của bạn, chúng ta sẽ sử dụng json-server để giả lập một API RESTful đơn giản. json-server rất hữu ích để mô phỏng một API backend nhanh chóng mà không cần phải xây dựng một server thực sự. Dưới đây là cách bạn có thể cài đặt và sử dụng json-server trong các bài lab của mình.

1. Cài đặt json-server

Đầu tiên, bạn cần cài đặt json-server. Bạn có thể cài đặt nó thông qua npm:

npm install -g json-server

Hoặc, bạn có thể cài đặt json-server trong dự án của mình dưới dạng một dependency:

npm install json-server --save-dev

2. Tạo tệp dữ liệu JSON

Sau khi cài đặt json-server, bạn sẽ cần tạo một tệp dữ liệu JSON (ví dụ, db.json) để giả lập cơ sở dữ liệu của API. Ví dụ, trong thư mục gốc của dự án, tạo một tệp db.json với dữ liệu mẫu:

{

"posts": [

{ "id": 1, "title": "Bài viết 1", "body": "Nội dung bài viết 1" },

{ "id": 2, "title": "Bài viết 2", "body": "Nội dung bài viết 2" }

],

"users": [

{ "id": 1, "name": "Nguyễn Văn A", "email": "a@example.com" },

{ "id": 2, "name": "Nguyễn Văn B", "email": "b@example.com" }

]

}

3. Chạy json-server

Tiếp theo, bạn có thể chạy json-server để khởi động một API giả lập. Bạn có thể chạy lệnh sau từ thư mục gốc của dự án:

json-server --watch db.json

Điều này sẽ tạo ra một API tại http://localhost:3000 với các endpoints như:

- GET /posts để lấy danh sách bài viết

- GET /posts/:id để lấy bài viết theo ID

- POST /posts để tạo bài viết mới

- PUT /posts/:id để cập nhật bài viết

- DELETE /posts/:id để xóa bài viết


#### Bài 2 Sử dụng useEffect để fetch dữ liệu từ API ( 2 điểm ):


Yêu cầu:

1. Fetch danh sách bài viết từ API (json-server).

2. Hiển thị danh sách bài viết trong giao diện React.

Hướng dẫn:

1. Tạo file src/labs/lab-5/Bai2.jsx với nội dung sau:

import { useState, useEffect } from "react";

import { Container, ListGroup } from "react-bootstrap";

import axios from "axios";

function Bai2() {

const [posts, setPosts] = useState([]);

useEffect(() => {

// Fetch dữ liệu từ API json-server

axios

.get("http://localhost:3000/posts")

.then((response) => {

setPosts(response.data);

})

.catch((error) => {

console.error("Có lỗi khi fetch dữ liệu:", error);

});

}, []); // Mảng rỗng để chỉ gọi khi component mount

return (

<Container className="mt-5">

<h3>Danh sách bài viết</h3>

<ListGroup>

{posts.map((post) => (

<ListGroup.Item key={post.id}>

<h5>{post.title}</h5>

<p>{post.body}</p>

</ListGroup.Item>

))}

</ListGroup>

</Container>

);

}

export default Bai2;


### PHẦN II:



#### Bài 3 Sử dụng useEffect với Dependencies ( 2 điểm ):


Yêu cầu:

1. Quản lý các thay đổi của state postId và fetch dữ liệu bài viết tương ứng.

2. Hiển thị bài viết theo postId.

Hướng dẫn:

1. Tạo file src/labs/lab-5/Bai3.jsx:

import { useState, useEffect } from "react";

import { Container, Button, ListGroup } from "react-bootstrap";

import axios from "axios";

function Bai3() {

const [postId, setPostId] = useState(1);

const [post, setPost] = useState({});

useEffect(() => {

// Fetch bài viết khi postId thay đổi

axios

.get(`http://localhost:5000/posts/${postId}`)

.then((response) => {

setPost(response.data);

})

.catch((error) => {

console.error("Có lỗi khi fetch dữ liệu:", error);

});

}, [postId]); // Chỉ gọi khi postId thay đổi

return (

<Container className="mt-5">

<Button variant="primary" onClick={() => setPostId(postId + 1)}>

Xem bài viết tiếp theo

</Button>

<h3 className="mt-3">{post.title}</h3>

<p>{post.body}</p>

</Container>

);

}

export default Bai3;


#### Bài 4 : Tạo Bài Viết Mới (POST) với json-server và React Hook Form ( 2 điểm ):


Yêu cầu:

1. Tạo một form để nhập tiêu đề và nội dung bài viết.

2. Khi người dùng gửi form, bài viết mới sẽ được tạo và gửi tới json-server.

Hướng dẫn:

Tạo file src/labs/lab-5/Bai4.jsx với nội dung sau:

import { useState } from "react";

import { Button, Container, Form } from "react-bootstrap";

import { useForm } from "react-hook-form";

import axios from "axios";

function Bai4() {

const [responseMessage, setResponseMessage] = useState("");

const {

register,

handleSubmit,

reset,

formState: { errors },

} = useForm();

const onSubmit = (data) => {

axios

.post("http://localhost:5000/posts", data)

.then((response) => {

setResponseMessage("Bài viết đã được tạo thành công!");

reset(); // Reset form sau khi gửi thành công

})

.catch((error) => {

setResponseMessage("Có lỗi xảy ra khi gửi bài viết.");

});

};

return (

<Container className="mt-5">

<Form onSubmit={handleSubmit(onSubmit)}>

<Form.Group className="mb-3">

<Form.Label>Tiêu đề</Form.Label>

<Form.Control

type="text"

{...register("title", { required: "Tiêu đề không được để trống" })}

/>

{errors.title && <p className="text-danger">{errors.title.message}</p>}

</Form.Group>

<Form.Group className="mb-3">

<Form.Label>Nội dung</Form.Label>

<Form.Control

as="textarea"

{...register("body", { required: "Nội dung không được để trống" })}

/>

{errors.body && <p className="text-danger">{errors.body.message}</p>}

</Form.Group>

<Button variant="primary" type="submit">

Tạo bài viết

</Button>

</Form>

{responseMessage && <p className="mt-3">{responseMessage}</p>}

</Container>

);

}

export default Bai4;


#### Bài 5 : Tạo Bài Viết Mới (POST) với json-server và React Hook Form ( 2 điểm ):


Yêu cầu:

1. Cập nhật bài viết bằng cách thay đổi nội dung và gửi lại.

2. Xóa bài viết khi người dùng nhấn nút “Xóa”.

Hướng dẫn:

Tạo file src/labs/lab-5/Bai5.jsx với nội dung sau:

import { useState, useEffect } from "react";

import { Button, Container, Form } from "react-bootstrap";

import { useForm } from "react-hook-form";

import axios from "axios";

function Bai4() {

const [postData, setPostData] = useState({});

const [postId, setPostId] = useState(1);

const [responseMessage, setResponseMessage] = useState("");

const {

register,

handleSubmit,

reset,

formState: { errors },

} = useForm();

useEffect(() => {

// Fetch dữ liệu bài viết khi ID thay đổi

axios

.get(`http://localhost:5000/posts/${postId}`)

.then((response) => {

setPostData(response.data);

reset(response.data); // Reset form khi dữ liệu bài viết được fetch

})

.catch((error) => {

console.error("Có lỗi khi fetch dữ liệu:", error);

});

}, [postId, reset]);

const handleUpdate = (data) => {

axios

.put(`http://localhost:5000/posts/${postId}`, data)

.then((response) => {

setResponseMessage("Bài viết đã được cập nhật thành công!");

})

.catch((error) => {

setResponseMessage("Có lỗi khi cập nhật bài viết.");

});

};

const handleDelete = () => {

axios

.delete(`http://localhost:5000/posts/${postId}`)

.then((response) => {

setResponseMessage("Bài viết đã được xóa thành công!");

})

.catch((error) => {

setResponseMessage("Có lỗi khi xóa bài viết.");

});

};

return (

<Container className="mt-5">

<Form onSubmit={handleSubmit(handleUpdate)}>

<Form.Group className="mb-3">

<Form.Label>Tiêu đề</Form.Label>

<Form.Control

type="text"

{...register("title", { required: "Tiêu đề không được để trống" })}

/>

{errors.title && <p className="text-danger">{errors.title.message}</p>}

</Form.Group>

<Form.Group className="mb-3">

<Form.Label>Nội dung</Form.Label>

<Form.Control

as="textarea"

{...register("body", { required: "Nội dung không được để trống" })}

/>

{errors.body && <p className="text-danger">{errors.body.message}</p>}

</Form.Group>

<Button variant="primary" type="submit">

Cập nhật bài viết

</Button>

<Button variant="danger" onClick={handleDelete} className="ms-2">

Xóa bài viết

</Button>

</Form>

{responseMessage && <p className="mt-3">{responseMessage}</p>}

</Container>

);

}

export default Bai4;

** Giảng viên có thể cho các bài tập phù hợp phục vụ assignment.

*** Yêu cầu nộp bài:

SV nén file (hoặc share thư mục google drive ) bao gồm các yêu cầu đã thực hiện

trên, nộp LMS đúng thời gian quy định của giảng viên. KHÔNG NỘP BÀI COI NHƯ KHÔNG CÓ ĐIỂM

- Hết ---