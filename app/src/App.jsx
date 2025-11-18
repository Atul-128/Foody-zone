import { useEffect, useState } from "react";
import styled from "styled-components";
import SearchResult from "./Component/SearchResult/SearchResult";

export const BASE_URL = "http://localhost:9000";

const App = () => { 

  let [data, setData] = useState(null);
  let [filteredData, setFilteredData] = useState(null);
  let [loading, setLoading] = useState(false);
  let [error, setError] = useState(null);
  let [selectedBtn, setSelectedBtn] = ("all")

  useEffect(() =>{
    const fetchFoodData = async () =>{
    const response = await fetch(BASE_URL);

    try{
        const json = await response.json();
        console.log(json);
        setData(json);
        setFilteredData(json);
        setLoading(false);
    }catch(error){
      setError("Unable to fatch data")
    }   
  }
    fetchFoodData();
  }, []);

  const searchFood = (e) =>{
    const searchValue = e.target.value;

    if(searchValue == ""){
      setFilteredData(null);
    }

    const filter = data?.filter((food) =>
      food.name?.toLowerCase().includes(searchValue.toLowerCase())
    );
    setFilteredData(filter);
  }

  const filterFood = (type) =>{
    if(type == "all"){
      setFilteredData(data);
      setSelectedBtn("all");
      return;
    }
    const filter = data?.filter((food) =>
      food.type.toLowerCase().includes(type.toLowerCase())
    );
    setFilteredData(filter);
    setSelectedBtn(type);
  };

  const filterBtns = [
    {
      name:"All",
      type:"all",
    },
    {
      name:"Breakfast",
      type:"breakfast",
    },
    {
      name:"Lunch",
      type:"lunch",
    },
    {
      name:"Dinner",
      type:"dinner",
    },
  ];

  if (error) return <div>{error}</div>
  if (loading) return <div>{loading}</div>

  return (
    <>
      <Container>
        <TopContainer>
          <div className="logo">
            <img src="logo.svg" alt="logo"/>
          </div>
          <div className="search">
            <input onChange={searchFood} placeholder="Search food"/>
          </div>          
        </TopContainer>
        <FilterContainer>
          {
            filterBtns.map((value) =>(
              <Button key={value.name} onClick={()=>filterFood(value.type)}>{value.name} </Button>
            ))
          }
          
        </FilterContainer>        
      </Container>
      <SearchResult data={filteredData}/>
    </>
  );
};

export default App;

export const Container = styled.div` 
  
`;
const TopContainer = styled.section`
  max-height:140px;
  display:flex;
  justify-content:space-between;
  padding:20px;
  align-items:center;

  .search{
    input{
      background-color:transparent;
      border:1px solid red;
      color:white;
      height:40px;
      font-size:16px;
      border-radius:5px;
    }
  }
    @media (0 < width < 600px){
    flex-direction: column;
    height:120px;
    }
`;
const FilterContainer = styled.section`
  display:flex;
  justify-content:center;
  gap:15px;
  padding-top:20px;
  padding-bottom:40px;
`;
export const Button = styled.button`
  background:#ff4343;
  border-radius:5px;
  padding:6px 12px;
  color:white;
  cursor:pointer;
  &:hover{
  background-color:#f22f2f;
  }
`;
