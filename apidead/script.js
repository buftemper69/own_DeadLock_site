'use strict'

let hero_list = document.querySelector(".hero-list");


class Heroes {
  static allHeroesStruct = [];

  static image_types = [
    'background_image',
    "background_image_webp",
    "hero_card_critical",
    "hero_card_critical_webp",
    "hero_card_gloat",
    "hero_card_gloat_webp",
    "icon_hero_card",
    "icon_hero_card_webp",
    "icon_image_small",
    "icon_image_small_webp",
    "minimap_image",
    "minimap_image_webp",
    "name_image",
    "top_bar_vertical_image",
    "top_bar_vertical_image_webp",
  ];


  static async getHeroIconCardWebp(name) {
    let img = await this.getHeroImages(name)
    return img.icon_hero_card_webp;
  }

  static async getHeroImages(name) {
    let hero = await this.getHero(name);


    return hero.images;
  }



  static async getAllHeroes() {
    const link = 'https://api.deadlock-api.com/v1/assets/heroes';

    try {
      const response = await fetch(link);

      return await response.json();
    }
    catch (error) {
      console.log(`Error : ${error}`);
    }
  }

  static async getAllHeroesMainPage() {
    let heroes = await this.getAllHeroes();

    let i = 0;
    let name_list = heroes.map((hero , index) => {
      return {id : ++index , name : hero.name , icon : hero.images.icon_hero_card_webp};
    })

    name_list.sort((a, b) => {
      return a.name.localeCompare(b.name)
    })

    this.allHeroesStruct = name_list;
  }

  static async getAllHeroesNameList() {
    let heroes = await this.getAllHeroes();

    let name_list = heroes.map(hero => {
      return {name : hero.name , class_name : hero.class_name};
    })

    name_list.sort((a, b) => {
      return a.name.localeCompare(b.name)
    })

    return name_list;
  }

  static async getHero(name) {
    const link = 'https://api.deadlock-api.com/v1/assets/heroes/by-name/';

    try {
      const response = await fetch(link + name);

      let data = await response.json();

      return data;
    }
    catch (error){
      concsole.log(error);
    }



  }
}


async function main() {
  try {
    await Heroes.getAllHeroesMainPage();

    console.log(Heroes.allHeroesStruct);

  }
  catch(err) {
    console.error(err);
  }

}

main();
