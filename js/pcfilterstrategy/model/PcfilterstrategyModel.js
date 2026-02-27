/**
 * @author xiu
 * @date 2023/7/11
 */
Ext.define('CGP.pcfilterstrategy.model.PcfilterstrategyModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'int',
            useNull: true
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.domain.bom.runtime.view.PageContentView'
        },
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'isInclude',
            type: 'boolean'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'relatedId',
            type: 'string'
        },
        {
            name: 'type',
            type: 'string'
        },
        {
            name: 'filters',
            type: 'array',
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/pageContentViews',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
    /*proxy: {
        type: 'memory',
        data: [
            {
                _id: '123',
                clazz: 'clazz',
                relatedId: '234',
                type: 'GLOBAL',
                description: 'description',
                name: 'Composing',
                isInclude: true,
                filters: [
                    {
                        tags: ['123', '2414', '12'],
                        effectType: '3',
                        clazz: 'LayerFilter'
                    },
                    {
                        clazz: 'DisplayObjectFilter'
                    },
                    {
                        tags: ['123', '2414', '12'],
                        effectType: '1',
                        clazz: 'LayerFilter'
                    }
                ]
            }
        ]
    },*/

})