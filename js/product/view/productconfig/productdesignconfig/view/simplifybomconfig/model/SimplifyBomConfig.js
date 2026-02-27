Ext.define('CGP.product.view.productconfig.productdesignconfig.view.simplifybomconfig.model.SimplifyBomConfig', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        }, {
            name: 'sbomNode',
            type: 'obejct'
        }, {
            name: 'materialViewType',
            type: 'object',
            convert: function (value, record) {
                var data = record.get('materialViewTypeTemplate');
                if (data) {
                    var clone = Ext.clone(value);
                    clone._id = data._id;
                    return clone;
                } else {
                    return value;
                }
            }
        }, {
            name: 'views',
            type: 'array'
        }, {
            name: 'producConfigDesigntId',
            type: 'int'
        }, {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.domain.simplifyBom.SimplifyBomConfig'
        },
        //
        {
            name: 'name',
            type: 'string'
        },
        //关联的mvt上的pcs配置了产品动态变量规则，会自动生成该字段，有了该字段后，保存pmvt/smvt时把该值替换到mvt字段中
        {
            name: 'materialViewTypeTemplate',
            valueType: 'object',
            useNull: true,
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/simplifyBomController',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})