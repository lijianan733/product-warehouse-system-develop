/**
 * Created by nan on 2019/3/27.
 */
Ext.define('CGP.mmaterialprocess.techclassificationdescription.model.TechClassificationDescriptionModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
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
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.eds.domain.archives.TechClassificationDescription'
        },
        {
            name: 'techCharacters',
            type: 'array'
        },
        {
            name: 'optionalArchives',
            type: 'array'
        }
    ],
    proxy: {
        url: mBomApiPath + 'api/eds/techclassificationdescription',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
