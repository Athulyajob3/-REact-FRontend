import React from 'react'
import { styled } from '@mui/material/styles'  
import { Button } from '@mui/material'

const CustomButton = ({
    backgroundcolor,
    color,
    buttonText,
    welcomebtn,
    guideBtn,
    getStartBtn
}) => {

    const StyledButton = styled(Button)(({ theme }) => ({
        backgroundColor: backgroundcolor,   
        color: color,
        fontWeight: '700',
        fontSize: '14px',
        cursor: 'pointer',
        padding: '0.5rem 1.25rem',
        borderRadius: '7px',
        textTransform: 'none',
        display: 'block',
        border: '2px solid transparent',    
        "&:hover": {
            backgroundColor: color,         
            color: backgroundcolor,
            borderColor: backgroundcolor
        },
        [theme.breakpoints.down("md")]: {
            margin: (welcomebtn || getStartBtn) && "0 auto 1rem auto",   
            width: (welcomebtn || getStartBtn) && "90%"                
        },
        [theme.breakpoints.down("sm")]: {
            marginTop: guideBtn && theme.spacing(3),   
            width: guideBtn && "90%"                   
        }
    }))

    return (
        <StyledButton>
            {buttonText}
        </StyledButton>
    )
}

export default CustomButton
