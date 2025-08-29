interface User {
  id: number;
  name: string;
}

async function fetchUser(id: number): Promise<User> {
  return new Promise(resolve =>
    setTimeout(() => resolve({ id, name: `User${id}` }), 1000)
  );
}

async function fetchUsers(ids: number[]): Promise<User[]> {
  // Promise.all giúp chạy song song
  return Promise.all(ids.map(id => fetchUser(id)));
}

fetchUsers([1, 2, 3]).then(users => console.log("B19:", users));
