const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcrypt');

async function main() {
  // Hash the password before storing it
  const hashedPassword = await bcrypt.hash('siddhu8sai', 10);

  // Create a new user with the hashed password
  const user = await prisma.user.create({
    data: {
      name: 'Siddharth',
      email: 'siddharthtipparthy@gmail.com',
      password: hashedPassword, // Store the hashed password
    },
  });

  console.log('User created:', user);
}

main()
  .catch(e => {
    console.error(e);
    throw e;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
