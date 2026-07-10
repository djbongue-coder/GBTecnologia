import { PrismaClient, LicenseType } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // ============================================
  // 1. Criar a escola GB Tecnologia (Admin)
  // ============================================
  const gbTecnologiaSchool = await prisma.school.upsert({
    where: { name: 'GB Tecnologia' },
    update: {},
    create: {
      name: 'GB Tecnologia',
      licenseKey: 'GBTEC-ADMIN-0000-0000',
      licenseType: 'Enterprise' as LicenseType,
      maxUsers: 10000,
      maxSchools: 1000,
      isActive: true,
      address: 'Rua das Tecnologias, 123',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01234-567',
      phone: '(11) 1234-5678',
    },
  });
  console.log('✅ Escola GB Tecnologia criada:', gbTecnologiaSchool.id);

  // ============================================
  // 2. Criar o usuário Super Admin
  // ============================================
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const superAdmin = await prisma.user.upsert({
    where: { email: 'admin@gbtecnologia.com' },
    update: {},
    create: {
      email: 'admin@gbtecnologia.com',
      password: hashedPassword,
      name: 'Super Admin',
      phone: '(11) 98765-4321',
      roles: ['Super Admin'],
      schoolId: gbTecnologiaSchool.id,
      isActive: true,
    },
  });
  console.log('✅ Usuário Super Admin criado:', superAdmin.id);

  // ============================================
  // 3. Criar escolas de exemplo
  // ============================================
  const schools = [
    {
      name: 'Escola Modelar',
      licenseType: 'Pro' as LicenseType,
      maxUsers: 1000,
      maxSchools: 20,
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 ano
      address: 'Av. das Escolas, 456',
      city: 'Rio de Janeiro',
      state: 'RJ',
      zipCode: '20000-000',
      phone: '(21) 1234-5678',
      isActive: true,
    },
    {
      name: 'Colégio Inovador',
      licenseType: 'Basic' as LicenseType,
      maxUsers: 200,
      maxSchools: 5,
      expiresAt: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000), // 6 meses
      address: 'Rua da Inovação, 789',
      city: 'Belo Horizonte',
      state: 'MG',
      zipCode: '30000-000',
      phone: '(31) 9876-5432',
      isActive: true,
    },
    {
      name: 'Instituto Educar',
      licenseType: 'Free' as LicenseType,
      maxUsers: 50,
      maxSchools: 1,
      address: 'Praça da Educação, 10',
      city: 'Porto Alegre',
      state: 'RS',
      zipCode: '90000-000',
      phone: '(51) 1234-5678',
      isActive: true,
    },
  ];

  for (const schoolData of schools) {
    const school = await prisma.school.create({
      data: schoolData,
    });
    console.log('✅ Escola criada:', school.name, '(', school.id, ')');

    // Criar usuário admin para cada escola
    const adminPassword = await bcrypt.hash('admin123', 10);
    await prisma.user.create({
      data: {
        email: `admin@${school.name.toLowerCase().replace(/\s+/g, '')}.com`,
        password: adminPassword,
        name: `Admin ${school.name}`,
        phone: school.phone,
        roles: ['Admin'],
        schoolId: school.id,
        isActive: true,
      },
    });
    console.log('  ✅ Usuário Admin criado para:', school.name);
  }

  // ============================================
  // 4. Criar usuários de exemplo
  // ============================================
  const users = [
    {
      email: 'professor@escolamodelar.com',
      password: await bcrypt.hash('prof123', 10),
      name: 'João Silva',
      roles: ['Teacher'],
      schoolId: (await prisma.school.findFirst({ where: { name: 'Escola Modelar' } }))?.id,
    },
    {
      email: 'aluno@escolamodelar.com',
      password: await bcrypt.hash('aluno123', 10),
      name: 'Maria Santos',
      roles: ['Student'],
      schoolId: (await prisma.school.findFirst({ where: { name: 'Escola Modelar' } }))?.id,
    },
    {
      email: 'pai@escolamodelar.com',
      password: await bcrypt.hash('pai123', 10),
      name: 'Carlos Souza',
      roles: ['Parent'],
      schoolId: (await prisma.school.findFirst({ where: { name: 'Escola Modelar' } }))?.id,
    },
    {
      email: 'financeiro@colegioinovador.com',
      password: await bcrypt.hash('fin123', 10),
      name: 'Ana Oliveira',
      roles: ['Finance'],
      schoolId: (await prisma.school.findFirst({ where: { name: 'Colégio Inovador' } }))?.id,
    },
    {
      email: 'rh@colegioinovador.com',
      password: await bcrypt.hash('rh123', 10),
      name: 'Pedro Costa',
      roles: ['HR'],
      schoolId: (await prisma.school.findFirst({ where: { name: 'Colégio Inovador' } }))?.id,
    },
  ];

  for (const userData of users) {
    await prisma.user.create({
      data: userData,
    });
    console.log('✅ Usuário criado:', userData.name);
  }

  // ============================================
  // 5. Criar categorias financeiras
  // ============================================
  const schoolsWithCategories = await prisma.school.findMany();
  for (const school of schoolsWithCategories) {
    await prisma.category.createMany({
      data: [
        {
          name: 'Mensalidades',
          type: 'revenue',
          schoolId: school.id,
          color: '#2563eb',
        },
        {
          name: 'Matrículas',
          type: 'revenue',
          schoolId: school.id,
          color: '#16a34a',
        },
        {
          name: 'Salários',
          type: 'expense',
          schoolId: school.id,
          color: '#dc2626',
        },
        {
          name: 'Material Escolar',
          type: 'expense',
          schoolId: school.id,
          color: '#f59e0b',
        },
        {
          name: 'Manutenção',
          type: 'expense',
          schoolId: school.id,
          color: '#8b5cf6',
        },
      ],
      skipDuplicates: true,
    });
    console.log('✅ Categorias financeiras criadas para:', school.name);
  }

  // ============================================
  // 6. Criar turmas de exemplo
  // ============================================
  const schoolModelar = await prisma.school.findFirst({ where: { name: 'Escola Modelar' } });
  if (schoolModelar) {
    const classes = [
      { name: '1º Ano A', grade: '1º Ano', section: 'A' },
      { name: '1º Ano B', grade: '1º Ano', section: 'B' },
      { name: '2º Ano A', grade: '2º Ano', section: 'A' },
      { name: '3º Ano A', grade: '3º Ano', section: 'A' },
    ];

    for (const classData of classes) {
      await prisma.class.create({
        data: {
          ...classData,
          schoolId: schoolModelar.id,
          capacity: 30,
          startTime: '07:30',
          endTime: '12:00',
          daysOfWeek: ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'],
          isActive: true,
        },
      });
      console.log('✅ Turma criada:', classData.name);
    }
  }

  // ============================================
  // 7. Criar disciplinas de exemplo
  // ============================================
  const subjects = [
    { name: 'Matemática', code: 'MAT' },
    { name: 'Português', code: 'POR' },
    { name: 'História', code: 'HIS' },
    { name: 'Geografia', code: 'GEO' },
    { name: 'Ciências', code: 'CIE' },
  ];

  for (const subjectData of subjects) {
    await prisma.subject.upsert({
      where: { code: subjectData.code },
      update: {},
      create: {
        ...subjectData,
        schoolId: schoolModelar?.id || '',
        isActive: true,
      },
    });
    console.log('✅ Disciplina criada:', subjectData.name);
  }

  // ============================================
  // 8. Criar logs de licença
  // ============================================
  await prisma.licenseAuditLog.createMany({
    data: [
      {
        schoolId: gbTecnologiaSchool.id,
        licenseKey: gbTecnologiaSchool.licenseKey || '',
        licenseType: gbTecnologiaSchool.licenseType,
        action: 'generate',
        ipAddress: '127.0.0.1',
        userAgent: 'Seed Script',
      },
      {
        schoolId: (await prisma.school.findFirst({ where: { name: 'Escola Modelar' } }))?.id || '',
        licenseKey: (await prisma.school.findFirst({ where: { name: 'Escola Modelar' } }))?.licenseKey || '',
        licenseType: 'Pro',
        action: 'generate',
        ipAddress: '127.0.0.1',
        userAgent: 'Seed Script',
      },
    ],
    skipDuplicates: true,
  });
  console.log('✅ Logs de licença criados');

  console.log('\n🎉 Seed concluído com sucesso!');
  console.log('\n📊 Resumo:');
  console.log(`- ${await prisma.school.count()} escolas`);
  console.log(`- ${await prisma.user.count()} usuários`);
  console.log(`- ${await prisma.category.count()} categorias financeiras`);
  console.log(`- ${await prisma.class.count()} turmas`);
  console.log(`- ${await prisma.subject.count()} disciplinas`);
}

main()
  .catch((e) => {
    console.error('❌ Erro ao executar seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
