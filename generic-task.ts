// 설명형 문법
// 제네릭 문법을 이용한 REST API 사용 실습
// https://jsonplaceholder.typicode.com/posts
// postTitle만 콘솔에 출력하기

interface Post {
  userId :number;
  id: number;
  title: string;
  body: string;
}

const getPost = async (): Promise<Post[]> => {
  const response:Response = await fetch("https://jsonplaceholder.typicode.com/posts")
  const datas:Post[] = await response.json()
  return datas
}

// getPost()
//   .then((posts:Post[]) => posts.map((post:Post) => post.title))
//   .then((titles:string[]) => titles)
//   .then(console.log)
//   .catch(console.log)

// https://jsonplaceholder.typicode.com/users
// phone만 출력하기

interface User {
  id :number;
  name: string;
  userName: string;
  email: string;
  address: {
    street : string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: number;
      lng: number
    }
  },
  phone: string;
  website: string;
  company:{
    name: string;
    catchPharse: string;
    bs: string;
  }
}

const getUser = async () : Promise<User[]> => {
  const response:Response = await fetch("https://jsonplaceholder.typicode.com/users")
  const datas:User[] = await response.json()
  return datas
}

getUser()
  .then((users:User[]) => users.map((user:User) => user.phone))
  .then((phones:string[]) => phones)
  .then(console.log)
  .catch(console.log)
