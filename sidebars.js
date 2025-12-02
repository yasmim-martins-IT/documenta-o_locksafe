/**
 * sidebars.js
 */

const sidebars = {
  loksafeSidebar: [
    {
      type: 'category',
      label: 'Documentação do Projeto',
      items: [
        'intro',
        {type : 'category' ,
           label : 'instalacao' , 
          items : ['instalacao/instal']
        }
        ,
        'arquitetura',
        {
          type: 'category',
          label: 'api',
          items: [
            'api/api',   // docs/api/api.md
            'api/auth',
            'api/usuario' , 
            'api/admin', 
            'api/categorias',
            'api/salas' , 
            'api/esp' ,
            'api/armario' ,
            'api/trava',
            'api/item',
            'api/problemas_relatados',
            'api/solicitacao',
            'api/historico',
            'api/webserver'
          ],
        },
        'iot',
        'canais_contato' , 
        'tutorial_uso',
        'modulo_uiux',
      ],
    },
  ],
};

module.exports = sidebars;