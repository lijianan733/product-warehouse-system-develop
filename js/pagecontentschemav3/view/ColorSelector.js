/**
 * @Description:
 * @author nan
 * @date 2024/9/2
 */
Ext.define("CGP.pagecontentschemav3.view.ColorSelector", {
    extend: "CGP.color.view.ColorGridCombo",
    alias: 'widget.color_selector',
    store: null,
    valueField: 'displayCode2',
    displayField: 'displayCode2',
    fieldLabel: '颜色(十进制值)',
    minValue: 0,
    matchFieldWidth: false,
    haveReset: true,
    autoQuery: false,
    editable: true,
    autoSelect: false,
    forceSelection: false,
    queryParam: '',
    queryMode: 'local',
    tipInfo: '输入的数据为十进制的颜色值',
    diySetValue: function (data) {
        var me = this;
        me.setValue({
            displayCode2: data
        });
    },
    diyGetValue: function () {
        var me = this;
        return me.getRawValue();
    },
    initComponent: function () {
        var me = this;
        me.callParent();
    }

})