/**
 * @Description:
 * @author nan
 * @date 2024/2/26
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.model.ProductMaterialViewTypeVersionFiveModel'
])
Ext.define("CGP.materialmvt.model.MaterialMVTModel", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string',
            useNull: true
        },
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: "com.qpp.cgp.domain.bom.MaterialMvt"
        },
        {
            name: 'material',
            type: 'object'
        },
        {
            name: 'materialViewType',
            type: 'object',
            /*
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
            */
        },
        {
            name: 'userAssign',
            type: 'string',
            defaultValue: null
        },
        {
            name: 'pageContentQty',
            type: 'object'
        }, {
            name: 'placeHolderVdCfgs',
            type: 'array'
        }, {
            name: 'variableDataSourceQtyCfgs',
            type: 'array'
        }, {
            name: 'pageContentRange',
            type: 'object'
        }, {
            name: 'pageContentIndexExpression',
            type: 'string'
        }, {
            name: 'productMaterialViewTemplateConfigIds',
            type: 'array'
        }, {
            name: 'actualWidthEx',
            type: 'object'
        }, {
            name: 'actualHeightEx',
            type: 'object'
        }, {
            name: 'actualUnit',
            type: 'string'
        },
        {
            name: 'condition',
            type: 'object'
        },
        {
            name: 'conditionDTO',
            type: 'object'
        },
        {
            name: 'mvtGroup',
            type: 'string'
        },
        {
            name: 'defaultTheme',
            type: 'object'
        },
        {//选出默认主题的表达式，优先级比defaultTheme高
            name: 'defaultThemeExpression',
            type: 'object'
        }, {//选出默认主题的表达式，优先级比defaultTheme高
            name: 'defaultThemeExpressionDTO',
            type: 'object'
        },
        //用于pmvt的唯一标识
        {
            name: 'code',
            type: 'string'
        },
        //是否作为预览显示
        {
            name: 'isPreview',
            type: 'boolean'
        },
        //支持业务类型
        {
            name: 'supportedResourceTypes',
            type: 'array'
        },
        //显示名
        {
            name: 'displayName',
            type: 'string'
        },
        /*  //关联的mvt上的pcs配置了产品动态变量规则，会自动生成该字段，有了该字段后，保存pmvt/smvt时把该值替换到mvt字段中
          {
              name: 'materialViewTypeTemplate',
              valueType: 'object',
              useNull: true,
          },*/ {
            name: 'sortOrder',
            type: 'int'
        },
        //pc显示名配置
        {
            name: 'pcDisplayNameConfig',
            type: 'object'
        },
        //标识是否支持随机卡功能
        // random
        // fix
        //pmvt/smvt上的字段

        {
            name: 'designMethod',
            type: 'string',
            defaultValue: 'FIX'
        },
        //mmvt上的字段
        {
            name: 'defaultDesignMethod',
            type: 'string',
            defaultValue: 'FIX'
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/materialMvts',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
});
