/**
 * Created by nan on 2020/3/2.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.uprocessinstanceargsconfig.model.UProcessInstanceArgsConfigModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'mmt',
            type: 'object'
        },
        {
            name: 'tech',
            type: 'object'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'args',
            type: 'array'
        }, {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.prepss.domain.dto.UProcessInstanceArgsConfigDTO'
        }
    ],
    proxy: {
        url: preApiPath + 'api/prepss/manager/uProcessInstanceArgsConfigs',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
