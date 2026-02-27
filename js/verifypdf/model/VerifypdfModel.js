/**
 * @author xiu
 * @date 2025/2/11
 */
Ext.define('CGP.verifypdf.model.VerifypdfModel', {
    extend: 'Ext.data.Model',
    idProperty: 'id',
    fields: [
            {
                name: 'id',
                type: 'int',
                useNull: true
            },
            {
                name: 'clazz',
                type: 'string',
                defaultValue: 'com.qpp.cgp.domain.common.color.RgbColor'
            },
            {
                name: 'type',
                type: 'string'
            },
            {
                name: 'name',
                type: 'string',
            }
            ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/colors',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})