export function getBobData() {
  // data
  let bob = {
    name: "bob",
    age: 50,
    address: {
      street: "Bobberton Ave",
      zip: 12345
    },
    family: [
      {
        name: 'Jimmy',
        relation: 'Cousin'
      },
      {
        name: 'Sally',
        relation: 'Aunt'
      }
    ],
    secret: {
      topSecret: {
        fact: "Wears mismatching socks"
      }
    }
  }
  // chaos
  if (Math.random() < .5) delete bob.age
  if (Math.random() < .5) delete bob.address
  if (Math.random() < .5) delete bob.family
  if (Math.random() < .2) delete bob.secret
  if (bob.address && Math.random() < .5) delete bob.address.street
  if (bob.family && Math.random() < .5) bob.family.pop()
  if (bob.family && Math.random() < .5) bob.family.shift()
  if (bob.secret && Math.random() < .2) delete bob.secret.topSecret

  return bob
}
