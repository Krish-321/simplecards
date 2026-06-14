import React from 'react'
import Card from './components/Card'


const App = () => {
  const jobOpenings = [
  {
    id: 1,
    brandLogo: "https://static.vecteezy.com/system/resources/thumbnails/022/613/027/small_2x/google-icon-logo-symbol-free-png.png",
    brandName: "Google",
    datePosted: "5 days ago",
    posts: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Mumbai, India"
  },
  {
    id: 2,
    brandLogo: "https://imgs.search.brave.com/1eH_Vvnx785PpshX9HBPj5F7xhMtPLUdoiOObLbvGwM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2ZmL2Ri/LzIwL2ZmZGIyMDcz/MDkxNWEyOTIyNDRj/MGFmOGVmYjIyY2Zl/LmpwZw",
    brandName: "Microsoft",
    datePosted: "2 weeks ago",
    posts: "Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hr",
    location: "Delhi, India"
  },
  {
    id: 3,
    brandLogo: "https://static.vecteezy.com/system/resources/thumbnails/019/766/223/small_2x/amazon-logo-amazon-icon-transparent-free-png.png",
    brandName: "Amazon",
    datePosted: "10 days ago",
    posts: "Backend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$42/hr",
    location: "Gurgram, India"
  },
  {
    id: 4,
    brandLogo: "https://imgs.search.brave.com/vIXMhvwrO1IvlI6AQJuo5B3QGgHq-FwDpSg4OxlD_54/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc3RpY2twbmcu/Y29tL3RodW1icy82/MWZhZTJkMzk1ZTZj/YTAwMDQ3YjRmMTIu/cG5n",
    brandName: "Meta",
    datePosted: "1 week ago",
    posts: "React Developer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Noida, India"
  },
  {
    id: 5,
    brandLogo: "https://imgs.search.brave.com/chrhNwReKtol3CNHsuEYjaaKrUdWI4EifAaFtIzDYSI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvYmx1/ZS1saXQtYXBwbGUt/bG9nby1pcGhvbmUt/dHp4MW9tMTZhNncw/dnBlay5qcGc",
    brandName: "Apple",
    datePosted: "3 weeks ago",
    posts: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Banglore, India"
  },
  {
    id: 6,
    brandLogo: "https://imgs.search.brave.com/KQpemxieUCA8HLRoN5UxyEFV1Wmc7bE2uxRsyJ5f6sU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc3RpY2twbmcu/Y29tL3RodW1icy82/Mjk3NjQ2ODdlYzc2/YjgyZmIyMWZjZTIu/cG5n",
    brandName: "Netflix",
    datePosted: "4 days ago",
    posts: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$75/hr",
    location: "Chennai, India"
  },
  {
    id: 7,
    brandLogo: "https://imgs.search.brave.com/KNVT2d7zgWWVeZxgd_XBw_9N-q5YrsxIE-PrtwGkGbc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2h1dHRlcnN0b2Nr/LmNvbS9pbWFnZS1p/bGx1c3RyYXRpb24v/YWRvYmUtbG9nby1m/b250LW9uLWRhcmst/MjYwbnctMjI2OTcx/Nzg0MS5qcGc",
    brandName: "Adobe",
    datePosted: "6 days ago",
    posts: "UI Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Hydrabad, India"
  },
  {
    id: 8,
    brandLogo: "https://imgs.search.brave.com/CxkQS56qeDPMuP9iYmgj8qrjQDvZ97cKOPh4PEDnBrw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzE4LzUxLzc5LzE5/LzM2MF9GXzE4NTE3/OTE5OTJfaWFZNFRr/OTlMNmpha1Y0UlI1/TVhNYWFtbXRJVGhn/QnQuanBn",
    brandName: "Uber",
    datePosted: "2 days ago",
    posts: "MERN Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "Pune, India"
  },
  {
    id: 9,
    brandLogo: "https://imgs.search.brave.com/myoA42e5qK9xwTuw9wS4mhzBToGhs_98f--3KtGatCg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2Q2L2Q3/L2UwL2Q2ZDdlMGJi/M2FhNjc2MTQyMzI1/MWRmZTY5MzgxNjhk/LmpwZw",
    brandName: "NVIDIA",
    datePosted: "8 weeks ago",
    posts: "AI Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Jaipur, India"
  },
  {
    id: 10,
    brandLogo: "https://imgs.search.brave.com/SSq89qI-4LX9aowwfVbaHAFMzB2rE75wbmlgu7BjTa8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c2FsZXNmb3JjZS5j/b20vbmV3cy93cC1j/b250ZW50L3VwbG9h/ZHMvc2l0ZXMvMy8y/MDIxLzA1L1NhbGVz/Zm9yY2UtbG9nby5q/cGc_dz0xMDI0",
    brandName: "Salesforce",
    datePosted: "12 days ago",
    posts: "JavaScript Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$48/hr",
    location: "Mumbai, India"
  }
];
return (
    <div className='parent'>
      {jobOpenings.map(function(elem,idx){
        return <div key={idx}>
        <Card company={elem.brandName} post={elem.posts} pay={elem.pay} datePosted={elem.datePosted} location={elem.location} tag1={elem.tag1} tag2={elem.tag2} brandLogo={elem.brandLogo}/>
        </div>
      })}
    </div>
  )
}

export default App
