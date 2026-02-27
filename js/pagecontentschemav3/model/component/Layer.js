/**
 * @Description:
 * @author nan
 * @date 2023/6/28
 */
Ext.define('CGP.pagecontentschemav3.model.component.Layer', {
        extend: 'Ext.data.Model',
        fields: [
            {
                name: '_id',
                type: 'number',
                useNull: true,
            },
            'clazz',
            {
                name: 'clipPath',
                type: 'object'
            },
            'description',
            'effectType',
            {
                name: 'readOnly',
                type: 'boolean',
                useNull: true,
            },
            {
                name: 'tags',
                type: 'array',
                useNull: true,
            },
            {
                name: 'zIndex',
                type: 'number',
                useNull: true,
            },

        ]
    }
);