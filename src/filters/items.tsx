import { useState } from 'react';

import DataAlpha from '../data/alphabet.json';
import DataAlchemical from '../data/item_alchemical.json';
import DataConsumable from '../data/item_consumables.json';
import DataArmors from '../data/item_armors.json';
import DataShields from '../data/item_shields.json';
import DataWeapons from '../data/item_weapons.json';
import DataWondrousHead from '../data/item_wondrous_head.json';
import DataWondrousBack from '../data/item_wondrous_back.json';
import DataWondrousNeck from '../data/item_wondrous_neck.json';
import DataWondrousArms from '../data/item_wondrous_arms.json';
import DataWondrousWaist from '../data/item_wondrous_waist.json';
import DataWondrousFeet from '../data/item_wondrous_feet.json';
import DataWondrousAccessory from '../data/item_wondrous_accessory.json';
import DataWondrousMisc from '../data/item_wondrous_misc.json';

import ItemTypes from '../data/item_types.json';

import Dialog from '../components/Dialog.tsx';
import Grid from '../components/Grid.tsx';
import Card from '../components/Card.tsx';
import Tabs from '../components/Tabs.tsx';

interface DataProps {
  name: string;
  duration?: string;
  description?: string;
  base?: string;
  benefit?: string;
  additional?: string;
  curse?: string;
  armor?: string | number;
  bonus?: number;
  filter: string;
}

const DataItems: DataProps[] = [
  ...DataAlchemical, 
  ...DataConsumable, 
  ...DataArmors,
  ...DataShields,
  ...DataWeapons,
  ...DataWondrousHead,
  ...DataWondrousBack,
  ...DataWondrousNeck,
  ...DataWondrousArms,
  ...DataWondrousWaist,
  ...DataWondrousFeet,
  ...DataWondrousAccessory,
  ...DataWondrousMisc
];

export default function Items() {

  const [alpha, alphaUpdate] = useState("*");
  const [type, typeUpdate] = useState("weapons");

  const Filters = [
    {id: 'type', title: 'Type', data: ItemTypes, state: type, update: typeUpdate, condensed: false},
    {id: 'name', title: 'Name', data: DataAlpha, state: alpha, update: alphaUpdate, condensed: true},
  ];

  return(
    <>
    <nav className="filters" aria-label="Spell filters" role="navigation">
      <Dialog type="secondary" triggerCopy="Filters" triggerButton="primary">
        {Filters.map(({ id, title, data, state, update, condensed}) => (
          <Tabs
            key={id}
            classes={condensed ? "condensed" : undefined}
            data={data}
            state={state}
            update={update}
          >
            <h3 className="tabs__title" data-heading="5">{title}</h3>
          </Tabs>
        ))}
      </Dialog>
    </nav>
    <Grid desktop="3" tablet="3" mobile="1">
      {DataItems.sort((a, b) => a.name < b.name ? -1 : 1).map((item, index) => {
                
        let alphaFilter = item.name.charAt(0);
        let typeFilter = item.filter;
        let itemBonus;

        // alphabetical filter
        if(alphaFilter !== alpha && alpha !== "*") return null;
                
        // type filter
        if(typeFilter !== type && type !== "*" || typeFilter === "-") return null;

        // armors + wondrous
        if (typeFilter === "weapons") {
          itemBonus = <> <strong>Bonus.</strong> +{item.bonus} {item.base} </>;
        }
        else {
          itemBonus = <> <strong>Bonus.</strong> +{item.armor} {item.base} </>;
        }

        let ItemBenefit = <> <strong>Benefit.</strong> {item.benefit} </>;
        let ItemCurse = <> <strong>Curse.</strong> {item.curse} </>;

        return(
          <Card
            key={index}
            card="items"
            title={item.name}
            badge={item.duration ? item.duration : ""}
            copy_1={item.description}
            copy_3={item.base ? itemBonus : ""}
            copy_4={item.benefit ? ItemBenefit : null}
            copy_5={item.additional ? item.additional  : null}
            copy_6={item.curse ? ItemCurse : null}
          />
        );

      })}
    </Grid>
    </>
  );

}