Ext.define("Ext.ux.form.field.Timestamp",{
	extend : 'Ext.form.FieldContainer',
	mixins : {
		field : 'Ext.form.field.Field'
	},
	requires : ["Ext.form.field.Date","Ext.form.field.Time"],
	alias : "widget.timestamp",
	
	layout : 'hbox',
	
	maxValue: null,//只能是毫秒数
	minValue: null,//
	
	initComponent : function(){
		var me = this;
		me.addEvents("change");
		me.items = [
		Ext.apply({
			xtype: 'datefield',
			submitValue: false,
            format: 'Y-m-d',
            allowBlank : me.allowBlank,
            flex: 5,
			itemId : 'date'
		},me.dateCfg),
		Ext.apply({
			xtype : 'timefield',
			submitValue: false,
            format: 'H:i:s',
            allowBlank : me.allowBlank,
            flex: 4,
			itemId : 'time',
			value : '00:00:00'
		},me.timeCfg)
		];
		
		me.callParent(arguments);
		me.dateField = me.down('datefield');
        me.timeField = me.down('timefield');
        me.dateField.on("change",function(){
        	//判断是否大于或小于最大最小值。
        	me.valideValue();
        	if(me.dateField.getValue() != null &&me.timeField.getValue() != null){
        		me.fireEvent("change",me,me.getValue());
        	}
        });
        me.timeField.on("change",function(){
        	if(me.dateField.getValue() != null && me.timeField.getValue() != null){
        		me.fireEvent("change",me,me.getValue());
        	}
        });
	},
	
	getValue: function () {
		if(this.dateField.getValue() == null || this.timeField.getSubmitValue() == null) return null;
        var me = this,
            value,
            time = me.timeField.getSubmitValue(),
            timeFormat = me.timeField.format;
        return me.dateField.getValue().getTime() + Ext.Date.parse(time,'H:i:s').getTime()-Ext.Date.parse("00:00:00",'H:i:s').getTime();
    },

    setValue: function (value) {
        var me = this,date = new Date(value);
        var dateValue = Ext.Date.format(date,me.dateField.format);
        var timeValue = Ext.Date.format(date,me.timeField.format);
        me.dateField.setValue(dateValue);
        me.timeField.setValue(timeValue);
    },

    getSubmitData: function () {
        var me = this,
            data = null;
        if (!me.disabled && me.submitValue && !me.isFileUpload()) {
            data = {},
            value = me.getValue(),
            data[me.getName()] = '' + value ? Ext.Date.format(value, me.submitFormat) : null;
        }
        return data;
    },

    getFormat: function () {
        var me = this;
        return (me.dateField.submitFormat || me.dateField.format) + " " + (me.timeField.submitFormat || me.timeField.format)
    },
    validate : function(){
    	var me = this;
    	if(! me.dateField.validate()) return false;
    	if(! me.timeField.validate()) return false;
    	return true;
    },
    getErrors : function(value){
    	var me = this;
    	var msg = me.dateField.getErrors(me.dateField.getValue());
    	return msg +";"+ me.timeField.getErrors(me.timeField.getValue());
    },
    markInvalid : function(msg){
    	var me = this;
    	me.dateField.markInvalid(me.dateField.getErrors(me.dateField.getValue()));
    	me.timeField.markInvalid(me.timeField.getErrors(me.timeField.getValue()));
    },
    valideValue : function(){
    	var me = this, value,dateNum,maxDateNum,minDateNum;
    	value = me.getValue();
    	dateNum = parseInt(value/(1000*3600*24));
    	if(me.maxValue != null){
	    	maxDateNum = parseInt(me.maxValue/(1000*3600*24));
	    	if(dateNum == maxDateNum){
	    			var timeNum = me.maxValue %(1000*3600*24) , time;
	    			time = new Date();
	    			time.setTime(timeNum);
	    			me.timeField.setMaxValue(Ext.Date.format(time,"H:i:s"));
	    	}else{
	    			me.timeField.setMaxValue(null);	
	    	}
    	}
    	if(me.minValue != null){
    		minDateNum = parseInt(me.minValue/(1000*3600*24));
	    	if(dateNum == minDateNum){
	    		var timeMini = me.minValue % (1000*3600*24);
	    		var time = new Date();
	    		time.setTime(timeMini);
	    		me.timeField.setMinValue(Ext.Date.format(time,"H:i:s"));
	    	}else{
	    		me.timeField.setMinValue(null);	
	    	}
    	}
    },
    setMaxValue : function(value){
    	var me = this, date;
    	me.maxValue = value;
    	date = new Date();
    	date.setTime(value);
    	me.dateField.setMaxValue(date);
    },
    setMinValue : function(value){
    	var me = this,date;
    	me.minValue = value;
    	date = new Date();
    	date.setTime(value);
    	me.dateField.setMinValue(date);
    }
});