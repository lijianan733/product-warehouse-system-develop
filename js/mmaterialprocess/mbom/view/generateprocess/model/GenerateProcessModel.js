/**
 * Created by nan on 2019/5/17.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.generateprocess.model.GenerateProcessModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/optionalProcesses',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'mmt',
            type: 'object'
        },
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'condition',
            type: 'object'
        },
        {
            name: 'version',
            type: 'int'
        },
        {
            name: 'tech',
            type: 'object'
        }, {
            name: 'clazz',
            type: 'string'

        }, {
            name: 'inputMapping',
            type: 'array'
        }, {
            name: 'techConditions',
            type: 'arrayl'
        }, {
            name: 'isCritical',
            type: 'array',
            convert: function (value) {
                if(!Ext.isEmpty(value)){
                    return value;
                }else{
                    return [];
                }
            }
        }

    ]
});
