/**
 * Created by nan on 2019/2/14.
 * 通过配置可以规定哪些类型的节点不能选择
 * disabledConfig:一个配置对象，用于过滤拥有配置值数据的节点,该配置对象属性为需要过滤的节点拥有的属性，如id,type
 */

Ext.define('Ext.ux.tree.UxTreeComboHasPagingV2', {
        extend: 'Ext.ux.tree.UxTreeComboHasPaging',
        alias: 'widget.uxtreecombohaspagingv2',
        disabledConfig: null,//指定禁用的节点{key:value}
        showCheckBox: false,//是否显示选择框
        initComponent: function () {
            var me = this;
            me.callParent();
            if (me.showCheckBox == true) {
                me.tree.store.on('load', function (store, node, records) {
                    Ext.each(records, function (record) {
                        if (me.disabledConfig && Ext.isObject(me.disabledConfig)) {//存在，且为对象
                            for (var i in me.disabledConfig) {
                                if (record.get(i) && record.get(i) == me.disabledConfig[i]) {//有存在这个字段对应的数据才执行
                                } else {
                                    record.set('checked', false);
                                }
                            }
                        }
                    })
                })
            }
            me.tree.on('beforeselect', function (selmodel, record) {
                if (me.disabledConfig && Ext.isObject(me.disabledConfig)) {//存在，且为对象
                    for (var i in me.disabledConfig) {
                        if (record.get(i) && record.get(i) == me.disabledConfig[i]) {//有存在这个字段对应的数据才执行
                            return false;
                        }
                    }
                }
            })
        }
    }
)