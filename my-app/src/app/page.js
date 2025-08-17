import 'bootstrap/dist/css/bootstrap.min.css';
import MovieApplication from '../components/MovieApplication';
import Head from 'next/head'


export default function Home() {
  return (
    <>
    <Head>
      <h1 className="text-center">Min filmlista</h1>
    </Head>
    <MovieApplication />
    </>
  );
}

