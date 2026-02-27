/**
 * @Description:
 * @author nan
 * @date 2024/3/9
 */
Ext.define('CGP.material.view.information.views.MaterialOperationBtn', {
    extend: 'Ext.button.Button',
    alias: 'widget.material_operation_btn',
    text: i18n.getKey('operator'),
    recordData: null,
    iconCls: 'icon_config',
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.material.controller.Controller');

        me.menu = [
            {
                text: i18n.getKey('material') + i18n.getKey('description') + i18n.getKey('info'),
                disabledCls: 'menu-item-display-none',
                handler: function () {
                    var recordData = me.recordData;
                    var type = recordData.type;
                    var id = recordData._id;
                    var isLeaf = recordData.isLeaf;
                    var name = recordData.name;
                    var clazz = recordData.clazz;
                    JSOpen({
                        id: 'materialdescriptioninfo',
                        url: path + 'partials/materialdescriptioninfo/materialdescriptioninfo.html' +
                            '?materialId=' + id +
                            '&materialName=' + name +
                            '&type=' + type +
                            '&leaf=' + isLeaf,
                        title: i18n.getKey('material') + i18n.getKey('description') + i18n.getKey('info'),
                        refresh: true
                    });
                }
            },
            {//smt才显示
                text: i18n.getKey('MMVT管理'),
                itemId: 'MMVTManage',
                handler: function (btn) {
                    var recordData = me.recordData;
                    var type = recordData.type;
                    var id = recordData._id;
                    var isLeaf = recordData.isLeaf;
                    var name = recordData.name;
                    var clazz = recordData.clazz;
                    JSOpen({
                        id: 'materialmvtpage',
                        url: path + 'partials/materialmvt/main.html' +
                            '?materialId=' + id +
                            '&materialClazz=' + clazz +
                            '&designId=' +
                            '&materialPath=',
                        title: i18n.getKey(`MMVT`),
                        refresh: true
                    })
                }
            },
            {
                text: i18n.getKey('主组件配置'),
                itemId: 'mainComponentConfig',
                hidden: !!me.recordData,
                handler: function (btn) {
                    if (me.recordData) {
                        controller.createSelectMainMaterial(me.recordData, 'material');
                    }
                }
            }
        ];
        me.callParent(arguments);
    },
    refreshData: function (data) {
        var me = this;
        me.recordData = data;
        var MMVTManage = me.menu.getComponent('MMVTManage');
        MMVTManage.setDisabled(me.recordData.clazz == 'com.qpp.cgp.domain.bom.MaterialSpu')
    }
})