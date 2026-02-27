/**
 * Created by nan on 2024/5/13.
 * 被影响属性规则的fieldset
 */
Ext.Loader.syncRequire([
    'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.ConstraintOfAttributePropertyFieldSet'
])
Ext.define('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.ConstraintOfGroupPropertyArrayFieldSet', {
    extend: 'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.DiyFieldSet',
    alias: 'widget.constraintofattributepropertyarrayfieldset',
    collapsible: false,
    header: false,
    autoScroll: true,
    style: {
        borderRadius: '10px'
    },
    isCanAddOrDelete: true,//是否可以对属性的property进行添加和删除，修改
    outGroups: null,//分组信息
    initComponent: function () {
        var me = this;
        var attributeContainerArr = [];
        me.isCanAddOrDelete = true;
        for (var i in me.outGroups) {
            var outGroup = me.outGroups[i];
            var attributeContainer = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.ConstraintOfGroupPropertyFieldSet', {
                title: outGroup.displayName + `<${outGroup._id}>(profile:${outGroup.profileName})`,
                outGroup: outGroup,
                width: 400,
                isCanAddOrDelete: me.isCanAddOrDelete,
            });
            attributeContainerArr.push(attributeContainer);
        }
        me.items = attributeContainerArr;
        me.callParent();
    },
    getValue: function () {
        var me = this;
        var result = [];
        for (var i = 0; i < me.items.items.length; i++) {
            result = result.concat(me.items.items[i].getValue());
        }
        return result;
    },
    /**
     * 重新把数据安装照skuAttribute分类
     * @param data Sku属性数组
     * {
     *     data:[],
     *     skuAttribute:{}
     * }
     */
    setValue: function (data) {
        var me = this;
        me.suspendLayouts();//挂起布局
        me.removeAll();
        var attributeContainerArr = [];
        for (var i = 0; i < data.length; i++) {
            var outGroup = data[i].group;
            var attributeContainer = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.ConstraintOfGroupPropertyFieldSet', {
                title: outGroup.displayName + `<${outGroup._id}>(profile:${outGroup.profileName})`,
                width: 400,
                outGroup: outGroup,
                value: data[i].data,
                isCanAddOrDelete: me.isCanAddOrDelete,
            });
            attributeContainerArr.push(attributeContainer);
        }
        me.add(attributeContainerArr);
        me.resumeLayouts();
        me.doLayout();
    }
})
