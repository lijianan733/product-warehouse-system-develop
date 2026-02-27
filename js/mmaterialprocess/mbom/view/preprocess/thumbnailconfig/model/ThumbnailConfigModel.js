/**
 * Created by nan on 2020/3/2.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.thumbnailconfig.model.ThumbnailConfigModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'mm',
            type: 'object'
        },
        {
            name: 'predicates',
            type: 'array'
        }, {
            name: 'description',
            type: 'string'
        }, {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.prepss.domain.dto.ThumbnailConfigDTO'
        }
    ],
    proxy: {
        url: preApiPath + 'api/prepss/manager/thumbnailConfigs',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
