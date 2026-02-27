/* Created by nan on 2018/5/11.
* 添加编辑功能，可以通过tree和textarea进行编辑
*/
Ext.define('Ext.ux.window.ShowJsonDataWindowV2', {
    extend: 'Ext.window.Window',
    alias: 'widget.showjsondatawindowv2',
    layout: 'fit',
    modal: true,
    constrain: true,
    width: 600,
    height: 605,
    maximizable: true,
    showValue: false,//默认只显示key
    editable: false,//显示的value和key字段是否可以编辑
    jsonTreePanelConfig: {
        keyColumnConfig: {},//key列的配置
        valueColumnConfig: {}//value列的配置
    },
    readOnly: false,
    isHiddenRawDateForm: false,//是否可以隐藏原始数据的form
    isHiddenCurrentDataFrom: false,//是否隐藏当前配置数据的from
    currentDateForm: null,//记录当前数据的Form,
    rawDateForm: null,//源数据form,第一次加载的数据
    jsonTreePanel: null,//显示json数据的treePanel,
    rawData: {},
    getValue: function () {
        var me = this;
        var json_data_panel = me.getComponent('json_data_panel');
        return json_data_panel.getValue();
    },
    isValid:function (){
      return this.items.items[0].isValid();
    },
    initComponent: function () {
        var me = this;
        me.items = [{
            xtype: 'json_data_panel',
            itemId: 'json_data_panel',
            showValue: me.showValue,//默认只显示key
            editable: me.editable,//显示的value和key字段是否可以编辑
            jsonTreePanelConfig: me.jsonTreePanelConfig,
            readOnly: me.readOnly,
            rawData: me.rawData,
            isHiddenRawDateForm: me.isHiddenRawDateForm,//是否可以隐藏原始数据的form
            isHiddenCurrentDataFrom: me.isHiddenCurrentDataFrom,//是否隐藏当前配置数据的from
            currentDateForm: me.currentDateForm,//记录当前数据的Form,
            rawDateForm: me.rawDateForm,//源数据form,第一次加载的数据
            jsonTreePanel: me.jsonTreePanel,//显示json数据的treePanel
        }];
        me.callParent(arguments);
    }
})
