// ===============================
// STRUCTURED MENU (FULL)
// ===============================

const structuredMenu = [

  // ================= FOOD =================
  {
    section: "Menu",
    categories: [

      {
        id: "salades",
        name: "Nos Salades",
        items: [
          { name: "Salade Italienne", description: "Roquette, mozzarella Burrata, pesto, olives, gressins", price: "21,00€", image: "salade.jpg" },
          { name: "Salade Di Parma", description: "Roquette, mozzarella Burrata, pesto, olives, jambon de Parme", price: "23,50€", image: null },
          { name: "Salade César façon l’étoile", description: "Salade Romaine, poulet croustillant, croûtons, grana padano, sauce César", price: "22,00€", image: null },
          { name: "Salade Niçoise", description: "Salade, tomate, œufs, concombre, céleri, poivrons, radis, thon, cébettes", price: "18,90€", image: null },
          { name: "Salade Périgourdine", description: "Salade, tomate, foie gras, magret fumé, champignons, haricots verts, noix", price: "28,00€", image: null },
          { name: "Salade Norvégienne", description: "Salade, tomate, crevettes, saumon fumé, toast au tarama, avocat", price: "26,00€", image: null }
        ]
      },

      {
        id: "pates",
        name: "Nos Pâtes",
        items: [
          { name: "Penne à la caponata", price: "18,50€", image: null },
          { name: "Penne au poulet curry doux", price: "18,50€", image: null },
          { name: "Penne aux artichauts", price: "22,00€", image: null },
          { name: "Gratin de penne à l’Italienne", price: "22,00€", image: null },
          { name: "Penne à la crème de truffe", price: "26,00€", image: null },
          { name: "Linguine bolognaise", price: "18,50€", image: null },
          { name: "Linguine aux 2 saumons", price: "23,00€", image: null }
        ]
      },

      {
        id: "viandes",
        name: "Nos Viandes",
        items: [
          { name: "Steack haché de boeuf frais", price: "19,90€", image: null },
          { name: "Hamburger maison XXL", price: "24,00€", image: null },
          { name: "Hamburger de luxe", price: "29,00€", image: null },
          { name: "Tartare - le classique 180g", price: "22,00€", image: null },
          { name: "Tartare à l’italienne 180g", price: "24,00€", image: null },
          { name: "Pavé de bœuf 200g", price: "28,00€", image: null },
          { name: "Piccata de volaille", price: "26,00€", image: null },
          { name: "Escalope de volaille Milanaise", price: "24,00€", image: null }
        ]
      },

      {
        id: "poissons",
        name: "Nos Poissons",
        items: [
          { name: "Tartare de saumon frais", price: "23,00€", image: null },
          { name: "Pavé de saumon", price: "27,00€", image: null },
          { name: "Filet de loup rôti", price: "27,00€", image: null }
        ]
      },

      {
        id: "bistro",
        name: "Le coin Bistro",
        items: [
          { name: "Omelette sur mesure", price: "14,90€", image: null },
          { name: "Croque monsieur maison", price: "13,90€", image: null },
          { name: "Croque madame maison", price: "15,90€", image: null },
          { name: "Club Poulet", price: "19,90€", image: null },
          { name: "Club Jambon", price: "19,90€", image: null },
          { name: "Club Saumon fumé", price: "21,90€", image: null }
        ]
      },

      {
        id: "menu_enfant",
        name: "Menu enfant",
        items: [
          { name: "Nuggets ou steak haché, frites et boule de glace au choix", price: "13,90€", image: null }
        ]
      }
    ]
  },

  // ================= DESSERT =================
  {
    section: "Desserts",
    categories: [

      {
        id: "desserts",
        name: "Nos Desserts",
        items: [
          { name: "Café gourmand", price: "9,50€", image: null },
          { name: "Tiramisu Maison", price: "8,50€", image: null },
          { name: "L'île flottante", price: "8,50€", image: null },
          { name: "La salade de fruits frais", price: "8,50€", image: null },
          { name: "Le moelleux au chocolat", price: "8,50€", image: null },
          { name: "La crème brûlée maison", price: "9,50€", image: null },
          { name: "Les profiteroles", price: "9,50€", image: null },
          { name: "La tarte tatin", price: "10,50€", image: null },
          { name: "Dessert du jour", price: "7,50€", image: null }
        ]
      },

      {
        id: "glaces",
        name: "Nos Glaces",
        items: [
          { name: "Banana split", description: "Chocolat noir, fraise, vanille", price: "9,50€", image: null },
          { name: "Dame blanche", price: "9,50€", image: null },
          { name: "Café ou chocolat liégeois", price: "9,50€", image: null },
          { name: "L’ardéchoise", price: "9,50€", image: null },
          { name: "Glace 2 boules", price: "5,00€", image: null },
          { name: "Glace 3 boules", price: "7,00€", image: null }
        ]
      },

      {
        id: "gaufres",
        name: "Nos Gaufres",
        items: [
          { name: "Gaufre au sucre", price: "4,90€", image: null },
          { name: "Gaufre au chocolat", price: "5,90€", image: null },
          { name: "Gaufre au Nutella", price: "5,90€", image: null },
          { name: "Gaufre châtaigne", price: "5,90€", image: null },
          { name: "Gaufre chantilly", price: "5,90€", image: null },
          { name: "Gaufre grand-mère", price: "5,90€", image: null },
          { name: "Gaufre caribou", price: "5,90€", image: null }
        ]
      },

      {
        id: "crepes",
        name: "Nos Crêpes",
        items: [
          { name: "Crêpe au sucre", price: "4,50€", image: null },
          { name: "Crêpe au chocolat", price: "4,90€", image: null },
          { name: "Crêpe au Nutella", price: "4,90€", image: null },
          { name: "Crêpe châtaigne", price: "4,90€", image: null },
          { name: "Crêpe grand-mère", price: "4,90€", image: null },
          { name: "Crêpe caribou", price: "5,90€", image: null },
          { name: "Crêpe maia", price: "5,90€", image: null },
          { name: "Crêpe grand froid", price: "6,90€", image: null },
          { name: "Crêpe Grand Marnier", price: "6,90€", image: null }
        ]
      },

      {
        id: "supplements",
        name: "Suppléments",
        items: [
          { name: "Supplément chantilly", price: "1,50€", image: null },
          { name: "Supplément boule de glace", price: "2,00€", image: null },
          { name: "Supplément banane", price: "2,00€", image: null }
        ]
      }
    ]
  },

  // ================= BOISSONS =================
  {
    section: "Boissons",
    categories: [

      {
        id: "jus",
        name: "Jus de fruits",
        items: [
          { name: "Fruits frais pressés", description: "Orange, citron, pamplemousse", price: "6,50€", image: null },
          { name: "Jus de fruits bouteille", description: "Ananas, abricot, ACE, banane, fraise, mangue, pêche, pomme, poire, orange, tomate", price: "4,50€", image: null }
        ]
      },

      {
        id: "eaux",
        name: "Les eaux",
        items: [
          { name: "Evian 33cl", price: "4,50€", image: null },
          { name: "Evian 75cl", price: "6,50€", image: null },
          { name: "Badoit 33cl", price: "4,50€", image: null },
          { name: "Badoit 75cl", price: "6,50€", image: null },
          { name: "Perrier", price: "4,20€", image: null }
        ]
      },

      {
        id: "milkshakes",
        name: "Milkshakes",
        items: [
          { name: "Milkshake (parfum au choix)", description: "Vanille, chocolat, citron, fraise, pistache, café, framboise", price: "6,90€", image: null }
        ]
      },

      {
        id: "boissons_chaudes",
        name: "Boissons chaudes",
        items: [
          { name: "Café", price: "2,50€", image: null },
          { name: "Café décaféiné", price: "2,90€", image: null },
          { name: "Café noisette", price: "2,60€", image: null },
          { name: "Café crème", price: "3,90€", image: null },
          { name: "Cappuccino", price: "4,50€", image: null },
          { name: "Café ou chocolat viennois", price: "6,50€", image: null },
          { name: "Café américain", price: "3,50€", image: null },
          { name: "Thé nature ou parfumé", price: "3,80€", image: null },
          { name: "Thé vert menthe fraîche", price: "4,80€", image: null },
          { name: "Infusions", price: "3,80€", image: null },
          { name: "Chocolat chaud", price: "4,20€", image: null },
          { name: "Grog", price: "6,50€", image: null },
          { name: "Irish coffee", price: "14,50€", image: null }
        ]
      },

      {
        id: "cocktails_sans_alcool",
        name: "Cocktails (sans alcool)",
        items: [
          { name: "Brise glace", price: "7,50€", image: null },
          { name: "Waikiki", price: "7,50€", image: null },
          { name: "Exotique", price: "7,50€", image: null },
          { name: "Virgin Mojito", price: "7,50€", image: null }
        ]
      },

      {
        id: "cocktails_avec_alcool",
        name: "Cocktails (avec alcool)",
        items: [
          { name: "Mojito", price: "9,50€", image: null },
          { name: "Margarita", price: "9,50€", image: null },
          { name: "Passionata", price: "9,50€", image: null },
          { name: "Gin fizz", price: "9,50€", image: null },
          { name: "Bloody Mary", price: "9,50€", image: null },
          { name: "Gin tonic", price: "9,50€", image: null }
        ]
      }
    ]
  },

  // ================= ALCOOLS =================
  {
    section: "Les alcools",
    categories: [

      {
        id: "kirs",
        name: "Kirs",
        items: [
          { name: "Kir vin blanc", price: "6,50€", image: null },
          { name: "Kir royal", price: "12,90€", image: null }
        ]
      },

      {
        id: "vins",
        name: "Vins",
        items: [
          { name: "Terre du Midi Blanc", price: "5,90€ / 29,00€", image: null },
          { name: "Terre du Midi Rosé", price: "5,90€ / 29,00€", image: null },
          { name: "Minuty «cuvée M» Rosé", price: "9,90€ / 47,00€", image: null },
          { name: "Beaume de Venise Rouge", price: "6,50€ / 33,00€", image: null },
          { name: "Loire Sauvignon", price: "7,90€", image: null },
          { name: "Muscadet AOP", price: "6,50€", image: null },
          { name: "Bordeaux AOP", price: "6,50€", image: null },
          { name: "Côtes-du-Rhône AOP", price: "6,50€", image: null }
        ]
      },

      {
        id: "champagnes",
        name: "Champagnes",
        items: [
          { name: "La bouteille", price: "69,00€", image: null },
          { name: "La coupe", price: "9,50€", image: null }
        ]
      },

      {
        id: "aperitifs",
        name: "Apéritifs",
        items: [
          { name: "Martini blanc ou rouge", price: "5,50€", image: null },
          { name: "Aperol Spritz", price: "11,90€", image: null },
          { name: "Campari orange", price: "9,90€", image: null },
          { name: "Pastis Ricard", price: "5,50€", image: null },
          { name: "Gin, vodka", price: "9,50€", image: null },
          { name: "Tequila", price: "9,50€", image: null },
          { name: "Suze", price: "5,50€", image: null },
          { name: "Porto", price: "5,50€", image: null }
        ]
      },

      {
        id: "bieres",
        name: "Bières",
        items: [
          { name: "Stella Artois", price: "4,90€ / 8,90€", image: null },
          { name: "Leffe", price: "5,50€ / 9,90€", image: null },
          { name: "Panache", price: "4,90€ / 8,90€", image: null },
          { name: "Monaco", price: "4,90€ / 8,90€", image: null },
          { name: "Hoegaarden", price: "7,90€", image: null },
          { name: "Heineken", price: "7,90€", image: null },
          { name: "Desperados", price: "8,50€", image: null },
          { name: "Pelforth", price: "6,90€", image: null },
          { name: "Bière sans alcool", price: "6,90€", image: null },
          { name: "Cocktails de bières (25cl)", price: "7,90€", image: null }
        ]
      },

      {
        id: "digestifs",
        name: "Digestifs",
        items: [
          { name: "Amaretto", price: "7,50€", image: null },
          { name: "Rhum", price: "7,50€", image: null },
          { name: "Armagnac", price: "7,50€", image: null },
          { name: "Calvados", price: "7,50€", image: null },
          { name: "Cognac", price: "7,50€", image: null },
          { name: "Get 27", price: "7,50€", image: null },
          { name: "Limoncello", price: "7,50€", image: null },
          { name: "Grappa", price: "7,50€", image: null }
        ]
      }
    ]
  }
];

// ===============================
// FLATTEN
// ===============================

const menuData = {
  categories: structuredMenu.flatMap(section =>
    section.categories.map(cat => ({
      id: cat.id,
      name: cat.name
    }))
  ),
  items: structuredMenu.flatMap(section =>
    section.categories.flatMap(cat =>
      cat.items.map(item => ({
        categoryId: cat.id,
        name: item.name,
        description: item.description || "",
        price: item.price,
        image: item.image || null
      }))
    )
  )
};