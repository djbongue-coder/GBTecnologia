import prisma from './index';

async function testConnection() {
  console.log('🔍 Testando conexão com o banco de dados...');

  try {
    // Testar conexão
    await prisma.$connect();
    console.log('✅ Conexão estabelecida com sucesso!');

    // Testar query simples
    const result = await prisma.$queryRaw`SELECT 1`;
    console.log('✅ Query de teste executada:', result);

    // Contar registros
    const userCount = await prisma.user.count();
    const schoolCount = await prisma.school.count();
    const classCount = await prisma.class.count();
    const subjectCount = await prisma.subject.count();

    console.log('\n📊 Estatísticas do banco:');
    console.log(`- Usuários: ${userCount}`);
    console.log(`- Escolas: ${schoolCount}`);
    console.log(`- Turmas: ${classCount}`);
    console.log(`- Disciplinas: ${subjectCount}`);

    // Listar escolas
    if (schoolCount > 0) {
      console.log('\n🏫 Escolas cadastradas:');
      const schools = await prisma.school.findMany({
        select: {
          id: true,
          name: true,
          licenseType: true,
          isActive: true,
        },
      });
      schools.forEach((school) => {
        console.log(`  - ${school.name} (${school.licenseType}, ${school.isActive ? 'Ativo' : 'Inativo'})`);
      });
    }

    // Listar usuários
    if (userCount > 0) {
      console.log('\n👥 Usuários cadastrados:');
      const users = await prisma.user.findMany({
        select: {
          id: true,
          name: true,
          email: true,
          roles: true,
          isActive: true,
        },
        take: 10,
      });
      users.forEach((user) => {
        console.log(`  - ${user.name} (${user.email}, Roles: ${user.roles.join(', ')})`);
      });
    }

    console.log('\n✅ Todos os testes passaram!');
  } catch (error) {
    console.error('❌ Erro ao testar conexão:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();
