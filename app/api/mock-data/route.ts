import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    colleges: [
      {
        name: 'SRM University',
        logo: 'https://upload.wikimedia.org/wikipedia/en/7/7a/SRM_Institute_of_Science_and_Technology_Logo.svg',
        fees: '₹1,50,000',
        duration: '2 Years',
        mode: 'Online',
        accreditations: ['UGC', 'AICTE']
      },
      {
        name: 'Manipal University',
        logo: 'https://upload.wikimedia.org/wikipedia/en/1/1f/Manipal_University_Jaipur_logo.png',
        fees: '₹1,80,000',
        duration: '1.5 Years',
        mode: 'Hybrid',
        accreditations: ['UGC']
      },
      {
        name: 'IIM Ahmedabad',
        logo: 'https://upload.wikimedia.org/wikipedia/en/c/cd/IIM%2C_Ahmedabad_Logo.svg',
        fees: '₹4,50,000',
        duration: '2 Years',
        mode: 'Online',
        accreditations: ['AICTE', 'AACSB']
      },
      {
        name: 'IIT BHU',
        logo: 'https://upload.wikimedia.org/wikipedia/en/3/36/IIT-BHU_Logo.svg',
        fees: '₹2,50,000',
        duration: '2 Years',
        mode: 'Online',
        accreditations: ['UGC', 'MHRD']
      },
      {
        name: 'IIT Delhi',
        logo: 'https://upload.wikimedia.org/wikipedia/en/f/fd/Indian_Institute_of_Technology_Delhi_Logo.svg',
        fees: '₹3,00,000',
        duration: '2 Years',
        mode: 'Hybrid',
        accreditations: ['UGC', 'AICTE']
      },
      {
        name: 'IIT Bombay',
        logo: 'https://upload.wikimedia.org/wikipedia/en/1/1d/Indian_Institute_of_Technology_Bombay_Logo.svg',
        fees: '₹4,00,000',
        duration: '2 Years',
        mode: 'Offline',
        accreditations: ['UGC', 'AACSB']
      }
    ]
  });
}
