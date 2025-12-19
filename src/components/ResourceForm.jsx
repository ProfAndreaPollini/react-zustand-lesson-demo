import React from "react";

const ResourceForm = ({ handleAddResource }) => {
  return (
    <form className="resource-form">
      <div>
        <label htmlFor="name">Nome: </label>
        <input type="text" id="name" name="name" placeholder="Nome risorsa" />
      </div>
      <div>
        <label htmlFor="quantity">Quantità: </label>
        <input type="number" id="quantity" name="quantity" placeholder="Quantità" min="0" />
      </div>
      <div>
        <label htmlFor="unit">Unità di misura: </label>
        <input type="text" id="unit" name="unit" placeholder="Unità di misura" />
      </div>
      <div>
        <label htmlFor="type">Tipo di risorsa: </label>
        <select id="type" name="type" defaultValue="">
          <option value="" disabled>Seleziona tipo</option>
          <option value="gas">Gas</option>
          <option value="liquid">Liquido</option>
          <option value="solid">Solido</option>
        </select>
      </div>
      <div>
        <button onClick={() => handleAddResource({name: document.getElementById("name").value, quantity: document.getElementById("quantity").value, unit: document.getElementById("unit").value, type: document.getElementById("type").value})}>Aggiungi Risorsa</button>
      </div>
      {/* Nessuna logica di submit, solo parte grafica */}
    </form>
  );
};

export default ResourceForm;
