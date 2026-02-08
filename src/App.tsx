import ListGroup from './components/ListGroup';

function App() {
  let items = ['Bo Nix', 'Courtland Sutton', 'Zach Allen', 'Pat Surtain II', 'Garrett Bolles'];
  
  const handleSelectItem = (item: string) => {
    console.log(item);
  };
  return ( 
    <div>
      <ListGroup items={items} heading="Broncos Players" onSelectItem={handleSelectItem}/>
      
    </div>
  );
};
export default App;